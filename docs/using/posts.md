---
title: Posts
description: Comment on and react to LinkedIn posts from the terminal.
---

```bash
lugh post comments "https://www.linkedin.com/feed/update/urn:li:activity:7123456789/"
lugh post comment 7123456789 "Great write-up" --dry-run
lugh post react 7123456789 --as PRAISE
```

Use the post's address or its number. Reactions are `LIKE`, `PRAISE` (celebrate), `APPRECIATION` (support), `EMPATHY` (love), `INTEREST` (insightful) and `ENTERTAINMENT` (funny).

:::note Not yet proven

Commenting and reacting haven't been tried on a live account. Use `--dry-run` first, check the result on linkedin.com, and [tell us](https://github.com/jovanfrandika/lugh/issues) if it fails.

:::
