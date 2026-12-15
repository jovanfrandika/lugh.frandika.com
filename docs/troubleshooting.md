---
title: Troubleshooting
description: Fixes for expired sessions, rate limits and changed LinkedIn requests.
---

## "Not signed in" or "rejected its li_at token"

The session ended, or LinkedIn didn't accept the cookies. [Sign in again](getting-started/sign-in.md) with `--from-curl` and the same profile name.

## "LinkedIn is rate-limiting"

You've searched too fast for LinkedIn. lugh waits and tries again by itself. If it keeps happening, stop for a few minutes or sign in, since signed-in searches have their own limit.

## Jobs from the wrong place

Use `-l` for the place. If LinkedIn doesn't know it, lugh prints a warning. Try a fuller name, such as `"San Francisco, California"`.

## `messages list` stopped working

LinkedIn sometimes changes the request behind its inbox. Until lugh catches up, open your messages on linkedin.com with the developer tools on **Network**, find the request containing `messengerConversations`, and set `LUGH_QUERY_CONVERSATIONS` to its `queryId`.

## Homebrew says Xcode is too old

Homebrew checks your developer tools before it installs anything. Update Xcode or the Command Line Tools, or [download lugh](getting-started/install.md#download) instead.

## Something else

Run the command again with `LUGH_DEBUG=1` and [open an issue](https://github.com/jovanfrandika/lugh/issues). Remove names, ids and message text first.
