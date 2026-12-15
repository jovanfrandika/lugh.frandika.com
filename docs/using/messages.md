---
title: Messages
description: Read your LinkedIn inbox, open a conversation and reply from the terminal.
---

```bash
lugh messages list
lugh messages list --unread --all-profiles
lugh messages list --preview
```

`--all-profiles` shows the inbox of every account you've added. `--preview` also fetches the latest message of each conversation, which takes one extra request each.

## Read and reply

Each conversation in the list has an id.

```bash
lugh messages show 2-YWJjZGVm
lugh messages send 2-YWJjZGVm -t "Thanks, talk tomorrow!"
lugh messages mark-read 2-YWJjZGVm
```

Add `--dry-run` to `send` to see exactly what would go out, without sending it.

:::note

Starting a conversation with someone new (`--to`) doesn't work in version 0.6.1. Send the first message on linkedin.com; after that you can reply from lugh.

:::
