---
title: Install
description: Install lugh with Homebrew, from a release download, or from source.
---

## Homebrew (macOS and Linux)

```bash
brew install jovanfrandika/tap/lugh
```

To update later, run `brew upgrade lugh`.

## Download

Ready-made programs for macOS, Linux and Windows are on the [releases page](https://github.com/jovanfrandika/lugh/releases/latest). Unpack the one for your system and put `lugh` somewhere on your `PATH`.

## From source

You need Rust 1.90 or newer.

```bash
cargo install --git https://github.com/jovanfrandika/lugh
```

## Check it works

```bash
lugh --version
lugh jobs search engineer -l "Tokyo, Japan" -n 3
```

Job search doesn't need an account. To use the rest, [sign in](sign-in.md).
