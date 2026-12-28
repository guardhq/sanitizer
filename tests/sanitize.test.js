import sanitize, { sanitize as named } from '../build/index.js';
import { createRequire } from 'node:module';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';


describe('sanitize', () => {
  it('leaves plain text as it is', () => {
    for (const text of ['Hello, world!', 'a_b-c.d 123', '  spaces  ', 'line\nbreak']) assert.equal(sanitize(text), text);
  });

  it('removes accents', () => {
    assert.equal(sanitize('aéà)àçé'), 'aea)ace');
    assert.equal(sanitize('Crème Brûlée'), 'Creme Brulee');
    assert.equal(sanitize('e\u0301'), 'e', 'accents written as a separate character');
    assert.equal(sanitize('Ħéłłø'), 'Hello');
  });

  it('turns fancy letters into normal ones', () => {
    for (const text of ['𝓗𝓮𝓵𝓵𝓸', 'Ⓗⓔⓛⓛⓞ', 'Ｈｅｌｌｏ', '𝐇𝐞𝐥𝐥𝐨']) assert.equal(sanitize(text), 'Hello', text);
    for (const text of ['🅷🅴🅻🅻🅾', '🅗🅔🅛🅛🅞', '🄷🄴🄻🄻🄾', 'ʜᴇʟʟᴏ']) assert.equal(sanitize(text), 'HELLO', text);
    assert.equal(sanitize('① ❷ ➂ ⓬ ⓿'), '1 2 3 12 0');
  });

  it('spells out other alphabets', () => {
    assert.equal(sanitize('Привет'), 'Privet');
    assert.equal(sanitize('漢字'), 'Han Zi ');
    assert.equal(sanitize('Łukasz Əliyev'), 'Lukasz Eliyev');
  });

  it('removes what has no plain version, and only that', () => {
    assert.equal(sanitize('hi 😀 there'), 'hi  there');
    assert.equal(sanitize('[?] undefined 😀'), '[?] undefined ');
  });

  it('removes invisible characters without splitting words', () => {
    assert.equal(sanitize('h\u200be\u200dl\u2060l\u00ado\ufeff'), 'hello');
    assert.equal(sanitize('\u3164\u200b', 'empty'), 'empty');
  });

  it('gives ASCII for every character there is', () => {
    for (let code = 0; code <= 0x10ffff; code++) {
      const character = String.fromCodePoint(code);
      const text = sanitize(character);
      if (/[^\x00-\x7f]|undefined|\[\?\]/.test(text)) assert.fail(`U+${code.toString(16)} became ${JSON.stringify(text)}`);
    }
    assert.equal(sanitize('é'), 'e', 'still right after seeing that many');
  });

  it('goes by what letters look like with lookalikes, but only then', () => {
    const lookalikes = (text) => sanitize(text, '', { lookalikes: true });
    assert.equal(lookalikes('раураl'), 'paypal');
    assert.equal(lookalikes('ѕрам'), 'spam');
    assert.equal(lookalikes('ᕼEᒪᒪO'), 'HELLO');
    assert.equal(lookalikes('Ηéllό 𝓗ⓘ'), 'Hello Hi');
    assert.equal(sanitize('раураl'), 'raural');
    assert.equal(sanitize('😀', 'fallback', { lookalikes: true }), 'fallback');
  });

  it('returns the fallback only when nothing is left', () => {
    assert.equal(sanitize('é', 'fallback'), 'e');
    assert.equal(sanitize('😀'), '');
    for (const text of ['😀', '']) {
      for (const fallback of ['fallback', '', null, 0, false]) assert.equal(sanitize(text, fallback), fallback);
    }
  });

  it('is a named and default export, also with require()', () => {
    const required = createRequire(import.meta.url)('../build/index.cjs');
    assert.equal(named, sanitize);
    assert.equal(required.default('é'), 'e');
    assert.equal(required.sanitize, required.default);
  });
});
