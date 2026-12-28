# @guardhq/sanitizer
**Turns fancy, accented, and disguised text into plain text. Made for usernames and word filters.**

<div>
  <img src="https://readmebadges.netlify.app/badges/made-with-ts.svg" alt="Made with TypeScript" />
  <img src="https://readmebadges.netlify.app/badges/made-with-love.svg" alt="Made with love" />
</div>


## 📦 Installation
```bash
$ npm install @guardhq/sanitizer # via npm
$ yarn add @guardhq/sanitizer    # via yarn
$ pnpm add @guardhq/sanitizer    # via pnpm
```
Requires **Node.js 22.12 or newer**. Upgrading from 2.x? See the [changelog](./CHANGELOG.md).


## 📘 Plain Text
`sanitize()` turns any text into plain ASCII, for searching, comparing, and word filters.
```ts
import { sanitize } from '@guardhq/sanitizer';

sanitize('Crème Brûlée'); // 'Creme Brulee'
sanitize('𝓗𝓮𝓵𝓵𝓸 🆆🅾🆁🅻🅳'); // 'Hello WORLD'
sanitize('Привет'); // 'Privet'
```

Invisible characters, emojis, and anything else without a plain version are removed. If nothing is left, you get an empty string, or the fallback you pass as the second argument:
```ts
sanitize('😀'); // ''
sanitize('😀', 'Unknown'); // 'Unknown'
sanitize('😀', null); // null
```

### Lookalikes
People get around word filters with letters that only look Latin. Turn on `lookalikes` to go by what letters look like, instead of how they're pronounced:
```ts
sanitize('раураl'); // 'raural', as these are Cyrillic letters
sanitize('раураl', '', { lookalikes: true }); // 'paypal'
```
This garbles text that's really Russian or Greek, so a filter should check the text both ways.


## 🏷️ Names
`cleanName()` makes a name readable, but keeps emojis and other languages.
```ts
import { cleanName } from '@guardhq/sanitizer';

cleanName('𝓐𝓷𝓲𝓴𝓮𝓽 🌸 桜'); // 'Aniket 🌸 桜'
cleanName('z̸̢̛a̶l̷g̶o̴'); // 'zalgo'
```
It turns fancy fonts into normal letters, and removes zalgo, strike-through, invisible characters, and extra spaces. Names that look empty become an empty string, so you can write `cleanName(name) || 'Unknown'`.

Neither function escapes HTML, Markdown, or SQL.


## 🪴 Support
[![Discord](https://discordwidgets.vercel.app/widgets/invite/vamQMmYBNN?theme=dark)](https://discord.gg/invite/vamQMmYBNN)
