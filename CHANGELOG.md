# Changelog

## 3.0.0
Version 3.0.0 catches the tricks people use to hide words, adds `cleanName()`, and is much faster. Your code doesn't need to change, but some text comes out differently. If you've saved sanitized text to compare with later, sanitize it again.

### Changed
- **Invisible characters are removed:** `hello` with zero-width characters between its letters is now `hello`. It used to be `h e l l o`.
- **More fancy letters and numbers:** `🅷🅸`, `🅗🅘`, and `❶` become `HI`, `HI`, and `1`. They used to be removed.
- **`ə` becomes `e`** instead of `@`.
- **`remove-accents` and `unorm` are no longer needed.** Node.js does their work now.

### Added
- **`cleanName()`:** Makes a name readable, but keeps emojis and other languages.
- **`lookalikes` option:** Turns letters that only look Latin into the ones they look like, so a Cyrillic `раураl` becomes `paypal`.
- **`sanitize` is a named export too.** The default export still works.

### Fixed
- A real `[?]` in the text is kept.
- Some rare characters, like `⓿`, became the word `undefined`.
- `Ł` became a lowercase `l`.
- `null`, `0`, and `false` fallbacks are returned as they are, instead of an empty string.
