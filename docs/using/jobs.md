---
title: Jobs
description: Search LinkedIn jobs by keyword, place, company and description, then get the link to apply.
---

## Search

```bash
lugh jobs search rust engineer -l "Jakarta, Indonesia"
lugh jobs search backend -l Singapore --remote --posted week --recent -n 10
lugh jobs search engineer -c apple -l "Tokyo, Japan"
```

Put the place in `-l`, not in the keywords. Keywords match the text of the posting, so `lugh jobs search apple tokyo` also finds jobs elsewhere that mention Tokyo. lugh notices and suggests the right form.

| Option | What it does |
| --- | --- |
| `-l`, `--location` | City, region or country. A LinkedIn location number works too |
| `-c`, `--company` | Only companies whose name contains this word |
| `--remote`, `--hybrid`, `--onsite` | Where the work happens |
| `--posted` | `24h`, `week`, `month`, or a number of seconds |
| `--level` | `internship`, `entry`, `associate`, `mid-senior`, `director`, `executive` |
| `--type` | `full-time`, `part-time`, `contract`, `temporary`, `internship`, `volunteer`, `other` |
| `--easy-apply` | Only jobs you can apply to on LinkedIn |
| `--distance` | Miles around the place |
| `--recent` | Newest first |
| `-n` | How many to show. The default is 25 |

You can repeat `--level` and `--type`.

### Search inside the description

```bash
lugh jobs search backend -l Indonesia --desc-has golang --desc-has kubernetes --desc-not php
```

Every `--desc-has` word must be there, and no `--desc-not` word may be. lugh opens each posting to check, so this is slower.

### Set a default place

```bash
lugh profile location "Tokyo, Japan"
```

This is saved for the account you're using. `-l` still overrides it. Without an account, set the `LUGH_LOCATION` environment variable instead.

## Read and apply

```bash
lugh jobs show 4400000001
lugh jobs apply 4400000001
```

Both take the job's number or its LinkedIn address. `show` prints the full description. `apply` prints the link and opens it in your browser; add `--no-open` to only print it. lugh never submits an application for you.

Signed in, you get the company's own application page when there is one. Signed out, you get the LinkedIn posting, which leads there.

## Signed in or signed out

With an account, searches go through it. Without one, or with `--guest`, lugh uses LinkedIn's public job pages, which limit how fast you can search. If LinkedIn asks it to slow down, lugh waits, tries again, and then shows what it already found.
