---
title: Sign in
description: Sign lugh in by copying one request from your browser. It never sees your password.
---

lugh borrows the session your browser already has. You never give it your password, so two-factor login isn't a problem.

1. Sign in to [linkedin.com](https://www.linkedin.com) in your browser.
2. Open the developer tools, go to **Network**, and reload the page.
3. Right-click any request to `www.linkedin.com` and choose **Copy → Copy as cURL (bash)**.
4. Type this command by hand, because copying it would replace the request on your clipboard:

```bash
pbpaste | lugh profile add work --from-curl
```

`work` is a name you choose for this account. lugh checks the session with LinkedIn and prints who you're signed in as.

`pbpaste` is macOS only. On Linux, use `xclip -o -selection clipboard` or `wl-paste` in its place.

:::caution Treat that copied request like a password

It contains your LinkedIn session. Don't paste it into a chat, an issue or a website.

:::

## When the session ends

Signing out in the browser also signs lugh out, and LinkedIn ends sessions on its own from time to time. Check with `lugh profile status`, and repeat the steps above with the same name to refresh it.

## Why copy the whole request?

LinkedIn compares the session with your browser's other cookies and its version. `lugh profile add work` on its own asks for just two cookies, `li_at` and `JSESSIONID`, but LinkedIn often rejects that pair.
