# Rest of World: Projects

Front-end code and assets behind the custom storytelling at [Rest of World](https://restofworld.org), a nonprofit publication covering technology's impact beyond the Western world.

This repo contains the JavaScript, CSS, images, SVGs, audio and video that give individual stories, series and special projects their own look and interactivity. It is served from `/wp-content/projects/` on [restofworld.org](https://restofworld.org).

## How it was used

Most of restofworld.org runs on a shared WordPress theme. When a story needed more than the standard templates and blocks could offer, such as a custom header, an animated graphic, an interactive or a whole standalone landing page, the code lives here.

- **One folder per project.** Each project lives in its own folder, organized by year (`2020/` to `2026/`) or by type (`series/`, `code/`, `pages/`). A story loads only the files for its own project.
- **Siloed by design.** Unlike the theme, project code is isolated. If something breaks, it breaks only that one article, not the site.
- **Built alongside editorial.** Editors build stories directly in production, so projects were often tested on draft posts with real content, and quick-turnaround pieces could go from review to live almost immediately.
- **Reusable pieces.** `code/` holds components used across multiple stories, including galleries, quizzes, glossary blocks, audio players and daily stats; requests for new features would often start here before potentially being formalized as a block within our core theme. `shared/` holds common utilities, and `creatives/` holds promotional units.

### Build

A small Gulp pipeline compiles each project's `main.scss` and `main.js` into `style.css` and `script.js`, with minified versions produced on deploy. See [`gulpfile.babel.js`](gulpfile.babel.js) for details.

```sh
npm install
npx gulp          # compile and watch main.scss / main.js
npx gulp build    # compile and minify for deployment
```

Some projects use their own tooling (for example Vite or Pug); those include built output in their folders.

## Notable projects

A selection from the work the product, design and editorial teams made together.

### 🍱 Bento projects

Smaller, playful treatments, roughly one a month, made with editorial.

| Project | Year | Folder |
|---|---|---|
| [Welcome to the Ambaniverse](https://restofworld.org/2022/welcome-to-the-ambaniverse/) | 2022 | [`2022/ambaniverse`](2022/ambaniverse) |
| [What's on your home screen?](https://restofworld.org/2020/whats-on-your-homescreen/) | 2020 | [`2020/homescreens`](2020/homescreens) |
| [Global tech company pronunciation guide](https://restofworld.org/2022/global-tech-company-pronunciation-guide/) | 2022 | [`2022/pronunciation-guide`](2022/pronunciation-guide) |
| [Chinese social media censorship](https://restofworld.org/2022/china-social-media-censorship/) | 2022 | [`2022/chinese-censorship`](2022/chinese-censorship) |
| [How people laugh online](https://restofworld.org/2023/how-people-laugh-online/) | 2023 | [`2023/laughing-bento`](2023/laughing-bento) |
| [What's in a domain name?](https://restofworld.org/2023/whats-in-a-domain-name/) | 2023 | [`2023/country-domains`](2023/country-domains) |

### 🌟 Special projects

Big, standalone products designed and developed with editorial.

| Project | Year | Folder |
|---|---|---|
| [Digital Divinity](https://restofworld.org/series/digital-divinity/) | 2024 | [`2024/digital-divinity`](2024/digital-divinity) |
| [AI Elections Tracker](https://restofworld.org/2024/elections-ai-tracker/) | 2024 | [`2024/election-ai-tracker`](2024/election-ai-tracker) |
| [Generative AI and stereotypes](https://restofworld.org/2023/ai-image-stereotypes/) | 2023 | [`2023/generative-ai`](2023/generative-ai) |
| [Internet Cafes](https://restofworld.org/2023/internet-cafes/) | 2023 | [`2023/internet-cafes--landing`](2023/internet-cafes--landing) |
| [RoW100](https://restofworld.org/row100) | 2020 | [`2020/row-100`](2020/row-100) |
| [Stat of the Day](https://restofworld.org/2020/stat-of-the-day/) | 2020 | [`code/sotd`](code/sotd) |

### 🌍 Enterprise projects

Larger editorial packages spanning stories from around the world, made with the enterprise editorial team.

| Project | Year | Folder |
|---|---|---|
| [The Global Gig Workers](https://restofworld.org/2021/the-global-gig-workers/) | 2021 | [`2021/gig-workers--landing`](2021/gig-workers--landing), [`2021/enterprise/gig-workers-index`](2021/enterprise/gig-workers-index) |
| [Beyond Silicon Valley: Tech Hubs](https://restofworld.org/2021/beyond-silicon-valley/) | 2021 | [`2021/tech-hubs--landing`](2021/tech-hubs--landing) |
| [Blackouts](https://restofworld.org/2022/blackouts/) | 2022 | [`2022/internet-blackouts`](2022/internet-blackouts) |
| [Global Tech's Very Bad Year](https://restofworld.org/2023/tech-layoffs-global-companies/) | 2023 | [`2023/tech-downturn`](2023/tech-downturn) |
| [The End of Skype](https://restofworld.org/2025/skype-shutting-down/) | 2025 | [`2025/skype-memorial`](2025/skype-memorial) |
| [Satellite Internet](https://restofworld.org/2025/satellites-space-based-internet/) | 2025 | [`2025/satellites`](2025/satellites) |

## Usage

The code is shared for reference and inspiration. Illustrations, photography, audio and video were commissioned for Rest of World stories and remain the property of their creators; they are not licensed for reuse.

## Security

This repo contains no active API keys, tokens or passwords. Any credentials that appear in older commits have since expired, been revoked, or changed.
