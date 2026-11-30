---
"@volksverpetzer/design-tokens": minor
---

New colour tokens `accentText` (`--vvp-accent-text`) and `borderAccent` (`--vvp-border-accent`), fixing dark-mode contrast on the crowdfunding donation form.

- `accentText` is the accent's text/outline role, the way `linkText` is primary's: `accent` stays the fill behind white text (donate button), `accentText` is for pink text on the page (selected amount pill, active custom-amount input). Volksverpetzer light `#C81F79` (4.59:1 on `surface`), dark `#E8559A` (5.79:1 on `background`, was 3.91:1 with `accent`); Mimikama light `#4E5F6B`, dark `#8FA0AB`.
- `borderAccent` outlines the amount pills, custom-amount input and progress track. Dark: Volksverpetzer `#8A5373` (3.33:1 on `background`, was 1.13:1 with `surfaceAccent`), Mimikama `#6B7680`. Light still equals `surfaceAccent` pending a design decision (it is 1.24:1 on white).

Both are covered by the contrast tests.
