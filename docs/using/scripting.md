---
title: Scripting
description: JSON output, environment variables and raw API calls.
---

Add `--json` to a command that lists or shows something, and pipe it on.

```bash
lugh jobs search rust -l Singapore --json | jq -r '.[].url'
```

| Variable | What it does |
| --- | --- |
| `LUGH_PROFILE` | The account to use |
| `LUGH_LOCATION` | Default place for job search |
| `LUGH_HOME` | Where lugh keeps its files |
| `LUGH_DEBUG=1` | Print the address of every request |

Keep loops slow. LinkedIn limits fast searches, and an account that acts like a bot can be restricted.

## Raw requests

For something lugh doesn't cover, call LinkedIn's private API as the current account:

```bash
lugh api get /me
lugh api post <path> --data '{"key": "value"}' --dry-run
```
