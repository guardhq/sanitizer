import { cleanName } from '../build/index.js';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';


const cleans = (names) => {
  for (const [name, expected] of Object.entries(names)) assert.equal(cleanName(name), expected, name);
};
const keeps = (names) => {
  for (const name of names) assert.equal(cleanName(name), name);
};


describe('cleanName', () => {
  it('turns fancy fonts into normal letters', () => {
    cleans({ '𝓕𝓪𝓷𝓬𝔂 𝓝𝓪𝓶𝓮': 'Fancy Name', 'Ｆｕｌｌｗｉｄｔｈ': 'Fullwidth', '🅰🅱🅲 ⓓ❶': 'ABC d1', 'ᴀɴɪᴋᴇᴛ ᵗʰⁱˢ': 'ANIKET this' });
  });

  it('removes zalgo and strike-through', () => {
    cleans({ 'z̸̢̛a̶l̷g̶o̴': 'zalgo', 'Z\u0300\u0301\u0302\u0303a': 'Za', 'ด้้้้้': 'ด' });
  });

  it('keeps names in other languages', () => {
    keeps(['राम राम', '日本語の名前', 'ကြိုး', 'Tiếng Việt', 'Əliyev Məmməd', 'می\u200cخواهم', 'Привет', 'Crème']);
  });

  it('keeps emojis whole', () => {
    keeps(['1️⃣ Bob', '🅰️ team', 'Ⓜ️etro', '👨‍👩‍👧 family', '🏳️‍🌈', '🧑🏽‍💻', '❤️‍🔥', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', '🇮🇳', 'Nike™']);
  });

  it('removes invisible characters and extra spaces', () => {
    cleans({ '\u202eevil': 'evil', 'a\u200db\u200cc\u200b': 'abc', '  a \n b  ': 'a b' });
  });

  it('returns an empty string for names that look empty', () => {
    for (const name of ['', '   ', '\u3164', '\u200b\u200d', '\ufe0f', '\u2800 \u2800']) assert.equal(cleanName(name), '', JSON.stringify(name));
  });
});
