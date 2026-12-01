# Experiments folder

Drop a finished lab here as one HTML file and it goes live on the website automatically.

- File name = web address: `torque.html` → `/labs/torque/`
  (lowercase letters, numbers and dashes only)
- Put these 4 tags inside the file's `<head>`:

```html
<title>Torque</title>
<meta name="description" content="One line that appears on the lab card.">
<meta name="lab:category" content="Mechanics">
<meta name="lab:emoji" content="🔧">
```

If the file name matches a "Coming soon" lab in `src/data/labs.js` (for example `torque.html`),
that card switches to **Live** by itself. A new name creates a new card.
Files starting with `_` are ignored (useful for drafts).
