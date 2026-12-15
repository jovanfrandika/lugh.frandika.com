---
title: Safety
description: How lugh uses your LinkedIn session, what it stores, and the risk to your account.
---

## The risk to your account

lugh isn't made or approved by LinkedIn. Once you're signed in, it uses the private API behind LinkedIn's website. Automating an account may break LinkedIn's User Agreement and can get it restricted or closed.

Searching jobs signed out doesn't involve your account at all. For the rest, use your own account, at the pace of a person.

## What lugh keeps

Your LinkedIn session cookies, your name and member id, and your default place are saved in a [folder on your machine](using/accounts.md#where-theyre-kept). They aren't encrypted, but on macOS and Linux only your user can read them. lugh never sees your password.

## What lugh sends

Requests go to LinkedIn and nowhere else. There's no tracking and no server in between. The code is [open](https://github.com/jovanfrandika/lugh) if you'd like to check.

## Look before you send

Commands that send a message, comment or reaction, change your profile, or upload a file take `--dry-run`, which prints the request without sending it. So do accepting and ignoring invitations.

## Sign lugh out

```bash
lugh profile remove work
```

This deletes the saved session from your machine. To end the session itself, sign out on linkedin.com.
