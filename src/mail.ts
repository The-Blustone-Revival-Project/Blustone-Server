/** Account-owned system notices, weekly social coupons and player mail. */
interface MailPeer { pvid: number; nickname: string }
export interface LocalMail {
  peer?: MailPeer;
  social_coupon?: "pending" | "claimed";
  id: number; content: string; created_datetime: number; is_read: number; is_archived: number;
}
export interface MailState { next_id: number; victory_notice_sent: boolean; received: LocalMail[]; deleted: number[]; sent?: LocalMail[]; sent_deleted?: number[] }
// LOCAL display identity, below the account allocator's 1000001 start. Native
// ParseMsgInfo falls back to recipient whenever sender_pvid is zero (G7ffe90).
// This is not a registered/authenticatable account or an original admin ID.
export const LOCAL_MAIL_SENDER = { pvid: 1, nickname: "Local replica" } as const;
export const LOCAL_MAIL_PORTRAIT_PATH = "/local-profile/replica-100.png";
export const emptyMail = (): MailState => ({ next_id: 1, victory_notice_sent: false, received: [], deleted: [] });
const MAX_ID = 0xffffffff;
const MAX_PAGE = 100;
// The ordinary composer configures Android's InputFilter.LengthFilter with 400 UTF-16 units.
const PLAYER_MAIL_LENGTH = 400;
function validPlayerText(content: unknown): content is string {
  return typeof content === "string" && content.length <= PLAYER_MAIL_LENGTH && !!content.trim() &&
    !content.includes("\0") && Buffer.from(content,"utf8").toString("utf8") === content;
}
export const SOCIAL_COUPON = "GC6";
const integer = (raw: unknown) => typeof raw === "number" ? raw :
  typeof raw === "string" && /^\d+$/.test(raw) ? Number(raw) : NaN;
export function normalizeMail(raw: unknown): MailState {
  if (raw === undefined) return emptyMail();
  const state = raw as MailState;
  const sent = state?.sent === undefined ? [] : state.sent;
  if (!Array.isArray(sent) || sent.some(row => !row?.peer || row.social_coupon !== undefined || row.is_archived !== 0 || row.is_read !== 1))
    throw new Error("Malformed sent mail");
  if (!state || !Number.isSafeInteger(state.next_id) || state.next_id < 1 || state.next_id > MAX_ID ||
      typeof state.victory_notice_sent !== "boolean" || !Array.isArray(state.received) ||
      [...state.received,...sent].some((row) => !row || !Number.isSafeInteger(row.id) || row.id < 1 || row.id >= state.next_id ||
        typeof row.content !== "string" || !row.content || row.content.length > 1024 ||
        !Number.isSafeInteger(row.created_datetime) || row.created_datetime < 0 || row.created_datetime > MAX_ID ||
        (row.peer !== undefined && (!row.peer || !Number.isSafeInteger(row.peer.pvid) || row.peer.pvid <= LOCAL_MAIL_SENDER.pvid ||
          !validPlayerText(row.content) || row.peer.pvid > MAX_ID || typeof row.peer.nickname !== "string" || !row.peer.nickname || row.social_coupon !== undefined)) ||
        (row.social_coupon !== undefined && !(row.social_coupon === "pending" && row.is_archived === 0 ||
          row.social_coupon === "claimed" && row.is_read === 1)) ||
        ![0, 1].includes(row.is_read) || ![0, 1].includes(row.is_archived)))
    throw new Error("Malformed mailbox state");
  const records = [...state.received,...sent];
  const ownedIds = new Set(records.map(row => row.id));
  if (ownedIds.size !== records.length) throw new Error("Duplicate mailbox ID");
  const deleted = state.deleted ?? [];
  const sentDeleted = state.sent_deleted === undefined ? [] : state.sent_deleted;
  if (!Array.isArray(deleted) || !Array.isArray(sentDeleted)) throw new Error("Malformed mailbox deletions");
  const tombstones = [...deleted,...sentDeleted];
  if (tombstones.some((id) => !Number.isSafeInteger(id) || id < 1 || id >= state.next_id || ownedIds.has(id)) ||
      new Set(tombstones).size !== tombstones.length) throw new Error("Malformed mailbox deletion state");
  return structuredClone({ ...state, deleted });
}
/** Both folders use one wire ID. The other owner may already have deleted their copy. */
export function validatePlayerMailOwners(games: ReadonlyMap<number,{mail: MailState}>) {
  const folders = new Map([...games].map(([owner,{mail}]) => [owner,{
    inbox:new Map(mail.received.filter(row=>row.peer).map(row=>[row.id,row])),
    outbox:new Map((mail.sent ?? []).map(row=>[row.id,row])),
    removedInbox:new Set(mail.deleted), removedOutbox:new Set(mail.sent_deleted),
  }]));
  for (const [owner,folder] of folders) {
    for (const sent of [false,true]) {
      for (const row of (sent ? folder.outbox : folder.inbox).values()) {
        const peerId = row.peer!.pvid, peer = folders.get(peerId);
        if (!peer || peerId === owner) throw new Error("Player mail references an invalid owner");
        const counterpart = (sent ? peer.inbox : peer.outbox).get(row.id);
        if (counterpart ? counterpart.peer?.pvid !== owner || counterpart.content !== row.content ||
            counterpart.created_datetime !== row.created_datetime : !(sent ? peer.removedInbox : peer.removedOutbox).has(row.id))
          throw new Error("Player mail copies disagree");
      }
    }
  }
}
export function recordVictoryNotice(state: MailState, stage: string, now: number): boolean {
  // LOCAL Unix-seconds timestamp, not a recovered original epoch policy.
  const created = Math.floor(now / 1000);
  if (state.victory_notice_sent || state.next_id >= MAX_ID ||
      !Number.isSafeInteger(created) || created < 0 || created > MAX_ID) return false;
  state.received.push({ id: state.next_id++, content:
    `Local revival notice: expedition ${stage} completed. Its rewards were already applied to your account. This message has no attachment.`,
    created_datetime: created, is_read: 0, is_archived: 0 });
  state.victory_notice_sent = true;
  return true;
}
export function deliverSocialCoupon(state: MailState, now: number): MailState {
  const created = Math.floor(now / 1000);
  if (state.next_id >= MAX_ID || !Number.isSafeInteger(created) || created < 0 || created > MAX_ID)
    throw new RangeError("Cannot allocate a weekly social reward message");
  const row: LocalMail = { id: state.next_id, social_coupon: "pending", content:
    "Weekly social reward earned. Open My Info to collect your Veteran gift ticket.",
    created_datetime: created, is_read: 0, is_archived: 0 };
  return { ...state, next_id: row.id + 1, received: [...state.received, row] };
}
export function ownedSocialCoupon(state: MailState, raw: unknown) {
  const id = integer(raw);
  return state.received.find(row => row.id === id && row.social_coupon !== undefined);
}
/** Prepare both mailboxes before the caller performs one durable write.
 * IDs must also be distinct across folders within either participant's native cache. */
export function deliverPlayerMail(sender: MailPeer, recipient: MailPeer, outbox: MailState, inbox: MailState,
    content: unknown, now: number) {
  if (!validPlayerText(content))
    throw new RangeError("Invalid mail text");
  const id = Math.max(outbox.next_id,inbox.next_id);
  const created_datetime = Math.floor(now / 1000);
  if (id >= MAX_ID || !Number.isInteger(created_datetime) || created_datetime < 0 || created_datetime > MAX_ID)
    throw new RangeError("Cannot allocate player mail");
  const row = {id, content, created_datetime, is_archived:0};
  return {id,
    outbox:{...outbox,next_id:id+1,sent:[...(outbox.sent ?? []),{...row,is_read:1,peer:recipient}]},
    inbox:{...inbox,next_id:id+1,received:[...inbox.received,{...row,is_read:0,peer:sender}]}};
}

export const unread = (state: MailState) => state.received.filter((row) => !row.is_read && !row.is_archived).length;
export function mailboxRequest(route: string, payload: Record<string, unknown>, state: MailState,
    pvid: number, nickname: string, persist: () => void): { data: Record<string, unknown> } | { error: string } {
  if (route === "/message/GetUnreadCount") return { data: { unread_count: unread(state) } };
  if (route === "/message/GetReceivedList" || route === "/message/GetSentList") {
    const start = integer(payload.start ?? 0), length = integer(payload.length ?? 20);
    const after = integer(payload.after ?? 0), before = integer(payload.before ?? 0);
    if (![start, length, after, before].every(Number.isSafeInteger) || start < 0 || length < 1 || length > MAX_PAGE || after < 0 || before < 0)
      return { error: "Invalid mail page" };
    // LOCAL offset/ID-bound paging. Original bound policy remains unknown.
    const sent = route === "/message/GetSentList";
    const rows = (sent ? state.sent ?? [] : state.received).filter((row) => !row.is_archived &&
      (!after || row.id > after) && (!before || row.id < before)).sort((a, b) => b.id - a.id).slice(start, start + length);
    return { data: { unread_count: unread(state), list: rows.map(({social_coupon, peer, ...row}) => ({ ...row,
      sender_pvid: sent ? pvid : (peer ?? LOCAL_MAIL_SENDER).pvid, sender_nickname: sent ? nickname : (peer ?? LOCAL_MAIL_SENDER).nickname,
      receiver_pvid: sent ? peer!.pvid : pvid, receiver_nickname: sent ? peer!.nickname : nickname,
      from_admin: peer ? 0 : 1, app_code: "_SR", attachment: social_coupon === "pending" ?
        { description: "Veteran gift ticket", item_list: [{code:SOCIAL_COUPON, quantity:1}] } : null,
      is_attachment_taken: social_coupon === "pending" ? 0 : 1 })) } };
  }
  if (route === "/message/Read" || route === "/message/Archive") {
    const id = integer(payload.target_list);
    if (!Number.isSafeInteger(id) || id < 1) return { error: "Mail requires one decimal target ID" };
    const row = state.received.find((row) => row.id === id);
    if (!row) return { error: "Owned message not found" };
    const field = route.endsWith("Read") ? "is_read" : "is_archived";
    if (field === "is_archived" && row.social_coupon === "pending") return { error: "Collect the ticket first" };
    if (!row[field]) {
      row[field] = 1;
      try { persist(); }
      catch (error) { row[field] = 0; throw error; }
    }
    return { data: { unread_count: unread(state), target_list: [id] } };
  }
  if (route === "/message/RemoveReceived" || route === "/message/RemoveSent") {
    const sent = route === "/message/RemoveSent";
    const rows = sent ? state.sent ?? [] : state.received;
    const deleted = sent ? state.sent_deleted ?? [] : state.deleted;
    // CSRSyncMail::ReqRemove appends a comma after every decimal ID.
    // LOCAL policy: settle the whole owned batch atomically; remember deletions
    // so a lost-response retry survives restart without accepting unknown IDs.
    const raw = payload.target_list;
    if (typeof raw !== "string" || !/^\d+(?:,\d+)*,?$/.test(raw)) return { error: "Mail requires decimal target IDs" };
    const ids = [...new Set(raw.replace(/,$/, "").split(",").map(integer))];
    if (ids.length > MAX_PAGE || ids.some((id) => !Number.isSafeInteger(id) || id < 1 ||
        (!rows.some(row => row.id === id) && !deleted.includes(id))))
      return { error: "Owned messages not found" };
    const fresh = ids.filter(id => !deleted.includes(id));
    if (rows.some(row => row.social_coupon === "pending" && ids.includes(row.id)))
      return { error: "Collect the ticket first" };
    if (fresh.length) {
      const kept = rows.filter(row => !ids.includes(row.id));
      if (sent) {
        const before = state.sent_deleted;
        state.sent = kept;
        state.sent_deleted = [...deleted,...fresh];
        try { persist(); }
        catch (error) {
          state.sent = rows;
          if (before) state.sent_deleted = before; else delete state.sent_deleted;
          throw error;
        }
      } else {
        const length = deleted.length;
        state.received = kept;
        deleted.push(...fresh);
        try { persist(); }
        catch (error) {
          state.received = rows;
          deleted.length = length;
          throw error;
        }
      }
    }
    return { data: { unread_count: unread(state), target_list: ids } };
  }
  return { error: "Mail operation or attachment is not reconstructed" };
}
