---
title: Your profile
description: Edit your LinkedIn headline, About and experience, one language at a time.
---

LinkedIn keeps a separate name, headline and About for each language your profile is in. lugh changes one language and leaves the others alone.

```bash
lugh me show
lugh me locales
lugh me update --locale en_US --headline "Site Reliability Engineer"
lugh me update --locale en_US --summary-file about.md
```

Add `--dry-run` to any change to see the exact request first.

## Add a language

```bash
lugh me update --locale ja_JP --add-language --headline "サイトリライアビリティエンジニア"
```

The new version needs a headline. The name is copied from your main language unless you pass `--first-name` and `--last-name`. This is public as soon as you run it.

## Experience

```bash
lugh me positions list
lugh me positions update 1234567890 --title "Site Reliability Engineer" --start 2025-07 --end present
lugh me positions update 1234567890 --locale ja_JP --description-file sre.ja.md
```

Positions are picked by the id from `list`, so two roles at one company don't get mixed up. Titles can be 100 characters and descriptions 2,000. Longer text is refused, never cut.

Add and remove positions on linkedin.com; lugh only edits existing ones.
