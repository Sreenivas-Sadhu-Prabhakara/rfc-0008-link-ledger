# Thirty-One Link Ledger

Maintain a browser-local educational ledger for one host pair: reserve a free TTY-like or file link, accept or reject it, release it, and inspect remaining capacity. Protect control link 0 and demonstrate pending reservations and linked file transfers.

[Open the utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0008-link-ledger/) · [Source repository](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0008-link-ledger) · [Official RFC 8](https://www.rfc-editor.org/rfc/rfc8.pdf)

## Community benefit

Explore how reserving one connection for coordination leaves a limited pool for terminal and file conversations. Intended audience: Students, educators and people learning why control traffic needs reserved space.

## Run and test

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000.
Use Node 22 or later to run `node --test`. No install or build step is needed.
The site has no runtime dependencies, tracking, storage, external scripts or fonts.
Inputs stay in this tab; reload resets state. All interactive features work offline after the modules load. This is not an offline-reload cache. External source links still require connectivity.

## Evidence and interpretation

I-2 PDF p. 5: 32 full-duplex links, control link 0 and 31 others for TTY-like/file connections. III-1 p. 8: file link parallel to an existing TTY-like link and accepted by both HOST user programs. III-2 p. 9: free-link choice, request/acceptance over link 0 (example 25).

Original allocation model, not a wire-protocol emulator. One full-duplex link uses one numbered slot. Numeric IDs 1–31, link 0 immutable control. Pending requests reserve a slot by model choice; auto-allocation picks smallest free ID, not an RFC rule. File requests require active TTY parent and two explicit user-program consents. Releasing a TTY releases its attached file entries by labelled model choice. No timeout, host-priority collision resolution, login, ASCII subset, opcode, checksum, encoding, DEL execution or network access implemented. Atomic rejection and deterministic event log; include accepted example link 25, duplicate, exhaustion and reset cases.

Original educational allocation model, not a reconstructed ARPANET protocol. Pending requests occupy slots; automatic assignment uses the smallest free ID; parent release removes attached file entries; event history keeps 60 entries. These are tool policies. The scan’s host-priority suggestion is not a complete collision protocol and is not simulated. No timeouts, login, remote echo, control opcodes, checksum, DEL execution or actual data transfer are implemented. Page 8 supplies file-consent requirements; detailed request/acceptance teaching for file links is a simplified model. The original PDF hash is recorded in the README and research plan.

Official status is **UNKNOWN**, not HISTORIC. This is a historical proposal, not a current Internet standard. Official [metadata](https://www.rfc-editor.org/rfc/rfc8.json) lists no formal updating or obsoleting RFCs. [Errata search](https://www.rfc-editor.org/errata_search.php?rfc=8) reported no matching records at review (2026-12-17 23:33:10 UTC); that does not certify an error-free source. [Status page](https://www.rfc-editor.org/info/rfc8).

Source format: pdf. Original source SHA-256: `bf4ccc7e2752e729e2fa3f701e0db8e3a82fb8a279fb6943d064e3b718b4a735`.
The complete transcript and all **12 of 12 PDF page images** were reviewed, including both diagrams. Official metadata page_count=0 is not the actual PDF page count. The hash above is of the original downloaded PDF.

## Try it

Load the example: TTY link 25 is active and file link 26 is pending. Accept 26, then release 25. Both slots become free under this model’s explicit cleanup rule. Next try reserving link 0 or an already occupied number; the existing ledger must stay intact.

## Publishing and contributing

Prepared for the deterministic daily runner, which runs tests and handles repository creation and GitHub Pages publication. This utility has not been published by the build agent. Pages serves the repository root; all runtime assets use relative paths. `.nojekyll` disables Jekyll. `ci/test.yml` is an inactive optional Actions template, kept outside `.github/workflows` for the configured credential.

Report issues with an RFC section/page and a reproducible example. [PROMOTION.md](PROMOTION.md) contains prepared sharing copy; no messages are sent automatically. Original code and reading notes are MIT licensed; referenced RFCs retain their own notices. Independent of the RFC Editor and IETF.
