---
title: Install
description: Install lugh with Homebrew, from a release download, or from source.
---

## Homebrew (macOS and Linux)

```bash
brew install jovanfrandika/tap/lugh
```

To update later, run `brew upgrade lugh`. Homebrew also sets up tab completion for commands, account names and saved searches.

## Download

Ready-made programs for macOS, Linux and Windows are on the [releases page](https://github.com/jovanfrandika/lugh/releases/latest). Unpack the one for your system and put `lugh` somewhere on your `PATH`.

## From source

You need Rust 1.90 or newer.

```bash
cargo install --git https://github.com/jovanfrandika/lugh
```

## Tab completion

Without Homebrew, add one line to your shell's startup file:

```bash
echo 'source <(COMPLETE=zsh lugh)' >> ~/.zshrc               # zsh
echo 'source <(COMPLETE=bash lugh)' >> ~/.bashrc             # bash
echo 'COMPLETE=fish lugh | source' >> ~/.config/fish/config.fish   # fish
```

## Check it works

```bash
lugh --version
lugh jobs search engineer -l "Tokyo, Japan" -n 3
```

Job search doesn't need an account. To use the rest, [sign in](sign-in.md).
