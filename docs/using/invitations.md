---
title: Invitations
description: See who wants to connect, read their note, and accept or ignore.
---

```bash
lugh invitations list
```

This shows who sent each invitation, their headline, the note if they wrote one, and an id.

```bash
lugh invitations accept "Jane Doe"
lugh invitations ignore "Jane Doe" --dry-run
```

You can use the id, the person's name, or their profile address. If two people share a name, lugh asks for the id instead.

A note that came with an invitation becomes a conversation once you accept, so you can [reply to it](messages.md#read-and-reply).
