# lugh.frandika.com

Website and docs for [lugh](https://github.com/jovanfrandika/lugh), LinkedIn from the
terminal. Docusaurus, served as static files by a Cloudflare Worker.

```sh
npm install
npm start        # live reload
npm run dev      # production build in wrangler; restart it after a rebuild
npm run deploy   # builds, deploys and attaches lugh.frandika.com
```

Pushes to `main` deploy through `.github/workflows/deploy.yml`, which needs a
`CLOUDFLARE_API_TOKEN` repo secret.

The style follows jovan.frandika.com (tokens in `src/css/custom.css`). The halftone is
"The Open Door" by William Henry Fox Talbot, 1844 (The Met, CC0), made with
`scripts/halftone.py`.

## License

[Apache License 2.0](LICENSE)
