import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const BREW = 'brew install jovanfrandika/tap/lugh';

// Made-up postings, in the exact layout `lugh jobs search` prints.
const JOBS = [
  ['Site Reliability Engineer', 'Hoshino Cloud', 'Tokyo, Japan (Remote) · 2026-12-14', '4400000001'],
  ['Platform Engineer, Rust', 'Kitsune Systems', 'Tokyo, Japan (Remote) · 2026-12-12', '4400000002'],
  ['Backend Engineer', 'Paper Lantern', 'Tokyo, Japan (Remote) · 2026-12-11', '4400000003'],
];

const FEATURES = [
  ['Jobs', 'Search by keyword, place, level and company, or by words in the description itself. No account needed.', '/docs/using/jobs'],
  ['Apply links', 'Read the whole posting, then open the page to apply. Signed in, you get the company’s own link when there is one.', '/docs/using/jobs#read-and-apply'],
  ['Accounts', 'Keep several signed in. Two terminals can be two people at the same time.', '/docs/using/accounts'],
  ['Messages', 'One inbox across every account. Read a thread, reply, get back to work.', '/docs/using/messages'],
  ['Invitations', 'See who’s asking and the note they wrote. Accept or ignore by name.', '/docs/using/invitations'],
  ['Your profile', 'Edit your headline, About and experience one language at a time. The others stay as they are.', '/docs/using/your-profile'],
];

function CopyCommand() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(BREW);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable: the command is visible to select */
    }
  };
  return (
    <div className={styles.command}>
      <code>
        <span className={styles.prompt}>$ </span>
        {BREW}
      </code>
      <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

function Terminal() {
  return (
    <figure className={styles.terminal} aria-label="Example of a lugh job search, with made-up companies">
      <p className={styles.typed}>
        <span className={styles.prompt}>$ </span>
        lugh jobs search engineer -l "Tokyo, Japan" --remote
      </p>
      <ol className={styles.results}>
        {JOBS.map(([title, company, meta, id], i) => (
          <li key={id}>
            <span className={styles.num}>{i + 1}.</span>
            <span>
              <span className={styles.job}>
                {title} — {company}
              </span>
              <span className={styles.meta}>{meta}</span>
              <span className={styles.meta}>linkedin.com/jobs/view/{id}/</span>
            </span>
          </li>
        ))}
      </ol>
      <p className={styles.next}>
        <span className={styles.prompt}>$ </span>
        lugh jobs apply 4400000001
        <span className={styles.cursor} aria-hidden="true" />
      </p>
    </figure>
  );
}

export default function Home() {
  return (
    <Layout
      title="LinkedIn, from your terminal"
      description="lugh is a small command-line tool for LinkedIn: search jobs, get the link to apply, read and answer messages, and edit your profile in every language, across several accounts."
    >
      <main className={styles.page}>
        <header className={styles.hero}>
          <p className="kicker">A command line for LinkedIn</p>
          <h1 className={styles.name}>lugh</h1>
          <p className={styles.tagline}>
            LinkedIn, from your <span className="press">terminal</span>.
          </p>
          <p className={styles.lede}>
            Search jobs, get the link to apply, answer your messages and keep your profile up to date, without opening
            the feed.
          </p>
          <CopyCommand />
          <div className={styles.actions}>
            <Link className="pill pill--solid" to="/docs/getting-started/install">
              Get started
            </Link>
            <Link className="pill" to="/docs/intro">
              Read the docs
            </Link>
          </div>
        </header>

        <figure className={styles.plate}>
          <picture>
            <source media="(max-width: 600px)" srcSet="/img/open-door-tall.webp" width="1120" height="1400" />
            <img
              src="/img/open-door-wide.webp"
              width="2160"
              height="1215"
              alt="Halftone photograph of a broom leaning in an open doorway, a lantern hanging on the wall beside it"
            />
          </picture>
        </figure>

        <section className={styles.split} aria-labelledby="search">
          <div>
            <p className="kicker">Jobs</p>
            <h2 id="search" className={styles.headline}>
              Straight to the door.
            </h2>
            <p className={styles.body}>
              Say what and where. lugh lists the postings, shows you the full description, and hands you the link to
              apply. It works before you sign in to anything.
            </p>
          </div>
          <Terminal />
        </section>

        <section className={styles.section} aria-labelledby="features">
          <p className="kicker">What it does</p>
          <h2 id="features" className={styles.headline}>
            The useful parts, none of the feed.
          </h2>
          <dl className={styles.features}>
            {FEATURES.map(([name, text, to]) => (
              <div key={name} className={styles.feature}>
                <dt>
                  <Link to={to}>{name}</Link>
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.legend} aria-labelledby="legend">
          <p className="kicker">The other Lugh</p>
          <h2 id="legend" className={styles.quote}>
            One man who could do them all.
          </h2>
          <p className={styles.body}>
            In Irish legend, Lugh comes to the gate of Tara and the doorkeeper asks what he can do. He names his trades
            one by one: wright, smith, harper, poet, physician. Each time he hears that they already have one. So he
            asks whether they have one man who can do them all, and they let him in.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="know">
          <p className="kicker">Before you sign in</p>
          <h2 id="know" className={styles.headline}>
            Read this part.
          </h2>
          <div className={styles.columns}>
            <p className={styles.body}>
              LinkedIn has no public API for most of this. Once you sign in, lugh uses the same private one as
              LinkedIn’s website, with your own browser session. That may break LinkedIn’s User Agreement and can get an
              account restricted.
            </p>
            <p className={styles.body}>
              Your session is saved on your own machine and is only ever sent to LinkedIn. lugh
              never sees your password. <Link to="/docs/safety">What to know about safety</Link>.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
