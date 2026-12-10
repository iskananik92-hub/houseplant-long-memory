# NOTES — The Houseplant's Long Memory

## Competition
- Slug: `u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47`
- Title: The Houseplant's Long Memory
- Pot: $2, 1st place only. Free entry. Deadline 2026-12-13T04:40:00Z (2026-12-13 11:40 WIB).
- Kind: program/v1, Node 22. `main.ts` writes one text to `/output/entry.txt`
  (or `$MAKEFUN_OUTPUT_DIR/entry.txt`).
- Gate: `/output/entry.txt` is UTF-8 text of 1–200 characters, not only
  whitespace. Only a valid entry goes before the judge.
- Judge (most important first): (1) one line spoken by a houseplant to the
  person who forgot to water it, passive-aggressive, clearly about being
  neglected; (2) passive aggression through courtesy / backhanded concern /
  polite disappointment, not open complaint; (3) one concrete piece of plant
  life (drooping leaves, dry soil, a dramatic sigh); (4) a single line, no
  setup, no explanation of the joke; (5) the plant's own weary, pointed voice.

## The line
> No rush at all — my third leaf gave up on Tuesday, and the dry soil has been counting every day you didn’t.

- 107 characters, 1 line, 112 bytes (UTF-8, trailing newline included).
- Winner pattern: concrete specific detail (third leaf, Tuesday) + clear
  mechanism (the leaf gave up; the dry soil counts) + second twist in the
  final words ("every day you didn't" — the count is of the owner's absences).
- Polite on the surface ("No rush at all"), cutting underneath; one concrete
  plant detail (third leaf, dry soil); no explanation of the joke; written
  fresh, not copied from any other entry or kit reference text.

## Tests
- `MAKEFUN_OUTPUT_DIR=$PWD/test-output node main.ts` → writes
  `test-output/entry.txt`; verified: 1 line, 107 chars, non-whitespace,
  no interior newline.
- `node main.ts` with no env var → writes `/output/entry.txt` correctly.
- `main.ts` also self-checks the gate (1–200 chars, single line,
  non-whitespace) and throws instead of writing bad output.
- Node in this environment: v24.22.1 (spec requires Node 22.18+; the grader
  runs Node 22.23.4).

## Files
- `main.ts` — entrypoint; writes the line to entry.txt.
- `LICENSE` — full MIT text, first line `SPDX-License-Identifier: MIT`,
  copyright iskananik92-hub 2026.
- `README.md` — the 3 live make.fun badges (make.fun/bounty/ URLs, owner
  iskananik92-hub, repo houseplant-long-memory).
- `.makefun/owner.json` — `{"wallet": "FmhNdwdrSW5Jyh8f2EEzBJJhWXE1Mk1eJ6BkYEpDUadz"}`.
- `NOTES.md` — this file.
- `kit/` — downloaded kit (unpack, headers, requirements); not part of the entry.
