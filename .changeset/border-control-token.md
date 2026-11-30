---
"@volksverpetzer/design-tokens": minor
"@volksverpetzer/ui-web": minor
---

New colour token `borderControl` (`--vvp-border-control`): the resting outline of form controls, at least 3:1 against `background` (WCAG 1.4.11). Volksverpetzer light `#6F94A6` (3.25:1), dark `#55707B` (3.73:1); Mimikama light `#888` (3.54:1), dark `#7A7A7A` (3.75:1).

`Input` and `PillGroup` use it for their borders instead of `surface`, which was only about 1.2:1 in both schemes, so unselected pills and empty inputs were hard to make out.
