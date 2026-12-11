# Drive ownership transfer — Apps Script web app

Primary implementation. Anyone who owns files (departing or current) can open
the link, authorize once, and the script (running as them) marks every Drive
item they own in the scoped folders as **offered for ownership** to the org
account. The org account can use the same URL in accept mode to accept pending
offers later in bulk.

See the repo `README.md` for the full design.

## Files

    appsscript.json   manifest: Advanced Drive service v3, drive scope,
                      webapp access=ANYONE, executeAs=USER_ACCESSING
    Code.gs           doGet + include()
    I18n.gs           nl/en strings, chosen from the end user's locale
    Offer.gs          setup(), target auto-detect, owned-item collection,
                      pendingOwner offers, chunked/resumable job state
    Index.html        the leaver UI

## One-time setup (as the org account)

1. `clasp login` as the **org account** (the durable account that should own the
   project and be the hand-over target).
2. `clasp create --type webapp --title "Drive ownership transfer"` (or
   `clasp clone <id>`), then `clasp push`.
3. In the editor, enable **Services > Drive API v3**.
4. Run the `setup()` function once. It resolves the target email
   (`DriveApp.getFileById(ScriptApp.getScriptId()).getOwner().getEmail()`) and
   caches it in a Script Property `ORG_EMAIL`. Verify the log line.
5. Deploy: **Deploy > New deployment > Web app**, Execute as *User accessing the
   web app*, Who has access *Anyone*. Copy the `/exec` URL.

## Dev cycle (clasp)

    npm i -g @google/clasp          # not installed here; ask before installing
    clasp login                     # as the org account
    clasp push                      # edit locally -> push
    # test on Deploy > Test deployments (/dev URL, owner only)
    clasp version "v1"
    clasp deploy -V <n> -d "prod"

`.clasprc.json` (refresh token) is gitignored — never commit it. `.clasp.json`
contains your deploy-specific script id, so it is gitignored too; copy
`.clasp.json.example` to `.clasp.json` and paste the id there.

## Leaver URL

    <exec-url>     # no parameters needed; scope and target are auto-detected

Scope = only the Drive items the caller **owns** that sit inside a folder
**owned by the org** (directly or in any nested subfolder). Personal files
outside the org's folders are never offered. The target is the org account
(script owner, cached by `setup()`); it is never a URL parameter.

## Job state / stuck jobs (current implementation)

- Resumable scan/offer/accept job state is stored in **per-user** Apps Script Properties (`PropertiesService.getUserProperties()`), chunked under `job_<token>_*` keys. This isolates users from each other (no shared `job_*` entries in Script Properties).
- `ORG_EMAIL` remains in Script Properties (shared script configuration set by `setup()`).
- Each run uses a random token (GUID) and a per-user `job_active` pointer (`token, mode, phase, progressing, updatedAtMs`). Continue/save operations require the token to match the active pointer, so an old tab/run cannot overwrite a newer run after reset/replacement.
- The code updates `updatedAtMs` on chunk saves; a fresh progressing job is treated as "still running" (default stale threshold: 5 minutes). Stale/non-progressing jobs can be replaced; a stuck job can be cleared via `resetActiveJob(force)`.
- Caveats (accepted): per-user Properties quota is still small (large jobs can still fail with "too many .../quota" errors); no transactional locking (single-user assumption); a very long single Drive API call can delay heartbeat updates (threshold is conservative); in-flight jobs from before this change are not migrated.
