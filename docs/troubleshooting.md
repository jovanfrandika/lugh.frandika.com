---
title: Troubleshooting
description: Fixes for expired sessions, rate limits and changed LinkedIn requests.
---

## "Not signed in" or "rejected its li_at token"

The session ended, or LinkedIn didn't accept the cookies.

- Added with `--browser`: lugh has already tried reading the browser again. Open linkedin.com in that browser profile, sign in if it asks, and run the command again.
- Added by copying a request: [sign in again](getting-started/sign-in.md) with the same profile name. Or switch to `--browser` on macOS, so it refreshes itself from then on.

## "macOS Keychain did not give lugh the key"

You chose Deny, or closed the dialog, when macOS asked about the browser's "Safe Storage" key. Run the command again and choose **Always Allow**.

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
