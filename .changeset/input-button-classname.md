---
"@volksverpetzer/ui-web": patch
---

`InputButton`: a `className` passed by the consumer is now added to the field's own `vvp-ui-input-button__field` class instead of replacing it. Before, it removed the field's layout class, so the room reserved for the embedded button was lost.
