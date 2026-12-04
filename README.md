# Blustone Server

A local TypeScript/Express compatibility server for the preserved BLUSTONE client. The server serves a single Blustone 2 catalogue. Reconstructed values and their historical sources are documented in the companion DataDump.

[Gameplay coverage and remaining milestones](docs/gameplay-coverage.md)

## Run on Windows

Requires Node.js22 or later and Python3.10 or later. A Git clone and the Docker
image contain code/reference tables, **not the runtime binary assets**. Install
the pinned resource bundle before starting:

```powershell
npm ci
npm run setup
npm run resources:verify
npm run build
npm start
```

`npm run setup` verifies existing resources or downloads and imports the pinned
[v1.3.0 resource ZIP](https://github.com/The-Blustone-Revival-Project/Blustone-Server/releases/tag/v1.3.0)
(about1.1GB). It checks SHA-256 and all968 manifest files, skips downloading when
they are already correct, and never overwrites differing files or account saves.
For an offline copy, use `npm run setup -- --bundle PATH_TO_RESOURCE_ZIP`.

The server loads its resource manifest and Blustone 2 game data on startup. It binds port 8080, advertises `http://10.0.2.2:8080` to Android and saves accounts in `var/state.json`. Keep that directory when upgrading.

Client compatibility matters: the validated client is the side-by-side
[Instrumented build](https://github.com/The-Blustone-Revival-Project/Blustone-Instrumented/releases).
A stock APK redirected through a proxy is not yet verified equivalent. The
instrumented client includes native and pre-start local-database compatibility
changes, not just logging; installing the resource bundle does not apply them.
See the [Discord report investigation](docs/discord-clean-install-and-assertion-2026-10-26.md)
for the `!sVal.empty()` preparation-screen assertion and targeted diagnostics.

For local HTTP verification or another port:

```powershell
npm start -- --host 127.0.0.1 --port 18081 --base-url http://127.0.0.1:18081 --state-file local/manual-test-state.json
```

A normal start serves the Hunter catalogue, six Markets, 190 Expedition stages and the Episode reward tables. The resource manifest includes 777 original package groups. See [game balance](docs/economy-balance-plan.md) for the values and their sources.

## Resource bundle

Resources are repo-local and pinned by `resources/manifests/imported-files.json`.
Binary trees are ignored by Git. The installer verifies the original assets before use.

```powershell
npm run setup
# Offline alternative:
npm run setup -- --bundle PATH_TO_RESOURCE_ZIP
npm run resources:verify
```

The importer verifies exact contents, lengths and SHA-256, and refuses to replace differing inputs. No sibling DataDump checkout, phone snapshot, junction or original Blustone folder is needed to run. Required textual Episode/catalogue evidence is included under `resources/reference/`. Bundle redistribution rights must be reviewed separately from this code's LICENSE.

## Verification

The tests use Python 3 (`python` on Windows, `python3` elsewhere) to verify original skill-icon resources.

```powershell
npm test
node scripts/verify-independent.mjs
```

The independent check starts the compiled server from an unrelated working directory with a temporary guest save. It verifies signed and encrypted game requests, the Hunter catalogue, the six Markets, the outfit catalogue and a ranged download from the 777-package manifest.

## Container option

GvG snapshot validation and native reward lookup are available as offline tools;
see [supplied snapshot workflow and remaining gates](docs/gvg-snapshot-workflow-2026-10-13.md).
No season, enrollment, reward claim or GvG route is enabled by these helpers.

Run `npm run setup` on the host first. Then `docker compose up --build -d`
mounts the imported `resources/runtime` read-only and persists `var/`. The bare
image does not embed the1.1GB bundle: running it without the resource mount is
not a complete game installation. The Node launch and tests are verified;
container build/runtime validation is recorded separately in the migration
report. Run one writer per state file.

[Migration plan and report](docs/migration/) · [Legacy server implementation notes](docs/legacy-server-README.md)

Release versions follow semver starting at 1.0.0; see [release policy](docs/RELEASING.md) and [changelog](CHANGELOG.md).

Optional supplied Gem polishing is available with
`BLUSTONE_GEM_POLISH_MODE=local-supplied-sequence` and complete owned before/after
Gem records, explicit references and gold quotes. It supplies atomic native
failure/success receipts without generating unknown rolls or growth. Default
disabled; see the [supplied transition workflow](docs/gem-supplied-polish-2026-10-23.md).
