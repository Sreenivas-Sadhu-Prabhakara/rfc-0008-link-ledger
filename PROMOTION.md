# Sharing kit — Thirty-One Link Ledger

## One-sentence benefit

Explore how reserving one connection for coordination leaves a limited pool for terminal and file conversations.

## Short share post

Explore an early networking idea with Thirty-One Link Ledger: Explore how reserving one connection for coordination leaves a limited pool for terminal and file conversations. Free, interactive and open source. An educational reading of RFC 8, not a current protocol implementation. https://sreenivas-sadhu-prabhakara.github.io/rfc-0008-link-ledger/

## Longer community post

What can a 1969 network proposal teach us today? Thirty-One Link Ledger turns specific evidence from RFC 8 into a small browser-local utility. Maintain a browser-local educational ledger for one host pair: reserve a free TTY-like or file link, accept or reject it, release it, and inspect remaining capacity. Protect control link 0 and demonstrate pending reservations and linked file transfers.

Explore how reserving one connection for coordination leaves a limited pool for terminal and file conversations. It is intended for students, educators and people learning why control traffic needs reserved space. Original educational allocation model, not a reconstructed ARPANET protocol. Pending requests occupy slots; automatic assignment uses the smallest free ID; parent release removes attached file entries; event history keeps 60 entries. These are tool policies. The scan’s host-priority suggestion is not a complete collision protocol and is not simulated. No timeouts, login, remote echo, control opcodes, checksum, DEL execution or actual data transfer are implemented. Page 8 supplies file-consent requirements; detailed request/acceptance teaching for file links is a simplified model.

The official status is UNKNOWN, not HISTORIC, and the proposal is not a current standard. All 12 scanned pages and the full extracted transcript were reviewed; uncertain handwriting stays uncertain. No tracking, accounts or dependencies. The tool works offline once loaded, while original-source links require a connection.

Try it: https://sreenivas-sadhu-prabhakara.github.io/rfc-0008-link-ledger/
Code and feedback: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0008-link-ledger
Original source: https://www.rfc-editor.org/rfc/rfc8.pdf
Status: https://www.rfc-editor.org/info/rfc8
Errata: https://www.rfc-editor.org/errata_search.php?rfc=8

## Small teaching exercise

Load the example: TTY link 25 is active and file link 26 is pending. Accept 26, then release 25. Both slots become free under this model’s explicit cleanup rule. Next try reserving link 0 or an already occupied number; the existing ledger must stay intact.

## Sharing notes

Prepared for the repository owner to adapt after the daily runner verifies publication. No outreach or social posting was performed. When sharing in a classroom or community, distinguish source statements from tool assumptions and invite page-specific corrections. Do not describe this as an implementation of a current standard.
