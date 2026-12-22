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
lugh jobs show 3
lugh jobs apply 3
lugh jobs show 4400000001
```

Both take a number from the last list lugh printed, the job's id, or its LinkedIn address. `show` prints the full description. `apply` prints the link and opens it in your browser; add `--no-open` to only print it. lugh never submits an application for you.

Signed in, you get the company's own application page when there is one. Signed out, you get the LinkedIn posting, which leads there.

## Watch a search

Save a search under a name. Each time you run it, you see only jobs it hasn't shown you before.

```bash
lugh jobs watch add sre-tokyo sre -l "Tokyo, Japan" --recent
lugh jobs watch
```

`watch add` takes the same words and options as `jobs search`. `lugh jobs watch` runs every saved search; `lugh jobs watch run sre-tokyo` runs one. `watch list` shows them and `watch remove` deletes one. Jobs you've marked are left out.

## Keep track of applications

```bash
lugh jobs mark 2 applied --note "referred by Aiko"
lugh jobs mark 5 ignored
lugh jobs tracked
```

The statuses are `saved`, `applied`, `interviewing`, `offer`, `rejected` and `ignored`. Search results show the status next to jobs you've marked, so you don't apply twice, and `ignored` jobs stay out of watched searches. `lugh jobs tracked --status applied` lists just one kind, and `unmark` forgets a job.

This list lives on your computer, separately for each account. LinkedIn never sees it.

## Signed in or signed out

With an account, searches go through it. Without one, or with `--guest`, lugh uses LinkedIn's public job pages, which limit how fast you can search. If LinkedIn asks it to slow down, lugh waits, tries again, and then shows what it already found.
