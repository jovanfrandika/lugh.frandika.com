---
title: Several accounts
description: Keep several LinkedIn accounts signed in and use them side by side.
---

Each account is a profile with a name you choose. [Sign in](../getting-started/sign-in.md) once for each, using a separate private window or browser profile so the sessions don't mix.

```bash
lugh profile list              # * marks the default
lugh profile use personal      # change the default
lugh profile status --all      # is everyone still signed in?
lugh profile remove work
```

## Pick one for a command

```bash
lugh -p work messages list
LUGH_PROFILE=personal lugh me whoami
```

Accounts are independent, so two terminals can use two of them at the same time.

## Where they're kept

| System | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/lugh` |
| Linux | `~/.config/lugh` |
| Windows | `%APPDATA%\lugh` |

Set `LUGH_HOME` to use another folder. On macOS and Linux, only your user can read the files.
