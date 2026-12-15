---
title: What is lugh?
description: lugh is a small command-line tool for LinkedIn, covering jobs, messages, invitations and your profile.
---

lugh is LinkedIn from the terminal: one small Rust program, about 5 MB, with no browser and nothing else to install.

You can use it to:

- [search jobs](using/jobs.md) and get the link to apply, with no account needed
- keep [several accounts](using/accounts.md) signed in at the same time
- read and answer your [messages](using/messages.md), and handle [invitations](using/invitations.md)
- edit [your profile](using/your-profile.md), one language at a time
- [comment on and react to](using/posts.md) posts

## Try it

```bash
brew install jovanfrandika/tap/lugh
lugh jobs search engineer -l "Tokyo, Japan"
```

Job search works straight away. For everything else, [sign in](getting-started/sign-in.md) first.

:::caution Before you sign in

LinkedIn has no public API for most of this, so lugh uses the private one behind its website. That may break LinkedIn's User Agreement and can get an account restricted. Read [Safety](safety.md) first.

:::
