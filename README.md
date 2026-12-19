# binarythistle: personal site

Les Jackson's personal site: projects, talks, YouTube and a blog. Built with
[Astro](https://astro.build) as plain static HTML, hosted on Azure Static Web Apps.

## Run it locally

First time only (or after pulling changes to `package.json`):

```bash
npm install
```

### Start and stop the dev server

The dev server shows the site at **http://localhost:4321** and reloads the page whenever
you save a file. Draft posts are visible here but not on the live site.

**In your terminal (simplest):**

```bash
npm run dev        # start; leave it running while you work
                   # stop: press q then Enter, or Ctrl+C
```

**In the background (keeps your terminal free):**

```bash
npx astro dev --background   # start
npx astro dev status         # is it running, and on which port?
npx astro dev logs           # see its output and errors
npx astro dev stop           # stop
```

If port 4321 is already in use (e.g. a background server you forgot about), Astro picks
the next free port and prints it. Run `npx astro dev status` to find it, or
`npx astro dev stop` to stop it.

### Build and preview the production site

```bash
npm run build      # production build into dist/ (this is what gets deployed)
npm run preview    # serve dist/ at http://localhost:4321; Ctrl+C to stop
```

## Where things live

| What                      | Where                             |
| ------------------------- | --------------------------------- |
| Name, bio, links, nav     | `src/site.ts`                     |
| Talks                     | `src/data/talks.yaml`             |
| Projects                  | `src/data/projects.yaml`          |
| Blog posts                | `src/content/blog/*.md`           |
| Avatar                    | `src/assets/avatar.png`           |
| Colours and fonts         | `src/styles/global.css`           |
| Blog post styles          | `src/pages/blog/[...slug].astro`  |
| Callout syntax plugin     | `src/plugins/callouts.mjs`        |
| Azure routing and headers | `public/staticwebapp.config.json` |
| Deploy pipeline           | `.github/workflows/deploy.yml`    |

## Writing a post

Create `src/content/blog/my-post.md`, or `src/content/blog/my-post/index.md`
if the post has images (put them in the same folder):

````markdown
---
title: My post
description: One line for the blog list, RSS and link previews.
date: 2026-12-19
tags: [dotnet, apis]
draft: true            # remove to publish
---

## A heading

Some text with `inline code`.

```csharp
Console.WriteLine("Code blocks are highlighted automatically");
```

:::info
Callouts: info, tip, warning, danger.
:::

:::tip[Custom title]
Put a title in square brackets.
:::

![Alt text](./diagram.png)

*fig. 1: an italic line under an image becomes its caption*

| Tables | work |
| ------ | ---- |
| like   | this |
````

## Optional extras

- **CV link:** add `public/cv.pdf`, then set `cv: '/cv.pdf'` in `src/site.ts`.
- **Latest YouTube videos on the home page:** set `YOUTUBE_CHANNEL_ID` (your `UC…`
  channel id) as a GitHub repository variable (Settings → Secrets and variables →
  Actions → Variables), or in a local `.env` file. While it's unset, the section is hidden.

## Deploying to Azure Static Web Apps

1. Push this folder to a GitHub repository.
2. In the Azure portal, create a **Static Web App** (Free plan). Choose **Other** as the
   deployment source, not GitHub, because the workflow is already in this repo.
3. On the new app's **Overview** page, choose **Manage deployment token** and copy it.
4. In the GitHub repo, add it as an Actions secret named `AZURE_STATIC_WEB_APPS_API_TOKEN`.
5. Push to `main`. The site builds and deploys. Each pull request gets its own preview URL.
6. Custom domain: in the Static Web App, open **Custom domains**, add your domain and
   follow the DNS steps. HTTPS is set up for you. Then set `site` in `astro.config.mjs`
   to that URL.
