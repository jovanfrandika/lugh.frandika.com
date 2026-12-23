---
title: Sign in
description: Sign lugh in from your browser. It never sees your password.
---

lugh borrows the session your browser already has. You never give it your password, so two-factor login isn't a problem.

## From your browser (macOS)

Sign in to [linkedin.com](https://www.linkedin.com) in Brave, Chrome, Edge, Arc or Chromium. Then:

```bash
lugh profile add work --browser brave
```

`work` is a name you choose for this account. lugh reads the LinkedIn cookies from the browser, checks them with LinkedIn, and prints who you're signed in as.

The first time, macOS asks whether lugh may use the browser's "Safe Storage" key. Enter your login password and choose **Always Allow**, so lugh can read it again later without asking. After a Homebrew upgrade macOS asks once more, because the program has changed.

From then on the account looks after itself. When LinkedIn ends the session, lugh reads the browser again and carries on. If that browser profile is now signed in as someone else, lugh refuses to switch and tells you.

### More than one account

Use a separate browser profile for each LinkedIn account, and name it:

```bash
lugh profile add personal --browser brave --browser-profile "Personal"
```

`--browser-profile` takes the name from the browser's profile menu. You only need it when more than one browser profile is signed in to LinkedIn.

:::note What's been tried

Signing in this way works on a live account with Brave. The automatic refresh after LinkedIn ends a session hasn't happened for real yet. If either fails, use the steps below.

:::

Run lugh from your own terminal. If macOS blocks it from the browser's files, lugh says so; give your terminal app **Full Disk Access** in System Settings → Privacy & Security, then try again.

## Copying a request (any system)

1. Sign in to [linkedin.com](https://www.linkedin.com) in your browser.
2. Open the developer tools, go to **Network**, and reload the page.
3. Right-click any request to `www.linkedin.com` and choose **Copy → Copy as cURL (bash)**.
4. Type this command by hand, because copying it would replace the request on your clipboard:

```bash
pbpaste | lugh profile add work --from-curl
```

`pbpaste` is macOS only. On Linux, use `xclip -o -selection clipboard` or `wl-paste` in its place.

:::caution Treat that copied request like a password

It contains your LinkedIn session. Don't paste it into a chat, an issue or a website.

:::

## When the session ends

Signing out in the browser also signs lugh out, and LinkedIn ends sessions on its own from time to time. Check with `lugh profile status`.

An account added with `--browser` refreshes itself; just make sure you're still signed in to LinkedIn in that browser profile. For an account added by copying a request, repeat those steps with the same name.

## Why copy the whole request?

LinkedIn compares the session with your browser's other cookies and its version. `lugh profile add work` on its own asks for just two cookies, `li_at` and `JSESSIONID`, but LinkedIn often rejects that pair.
