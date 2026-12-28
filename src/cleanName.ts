import { toPlain } from './letters';


// Followed by U+FE0F, these are emojis like 🅰️
const FANCY = new RegExp(`[${[
  '\\u{1D400}-\\u{1D7FF}',
  '\\uFF01-\\uFF5E',
  '\\u2460-\\u24FF\\u2776-\\u2793',
  '\\u{1F130}-\\u{1F149}\\u{1F150}-\\u{1F169}\\u{1F170}-\\u{1F189}',
  '\\u0262\\u026A\\u0274\\u0280\\u028F\\u0299\\u029C\\u029F\\uA730\\uA731\\u1D00-\\u1D7F',
  '\\u02B0-\\u02B8\\u02E0-\\u02E4\\u1D80-\\u1DBF\\u2071\\u207F\\u2090-\\u209C',
  '\\u2102\\u210A-\\u2113\\u2115\\u2119-\\u211D\\u2124\\u2128\\u212C-\\u2131\\u2133\\u2134\\u2145-\\u2149',
].join('')}](?!\\uFE0F)`, 'gu');

const ZALGO = /[\p{M}&&\p{Script=Inherited}]{3,}|(\p{M})\1{2,}/gv;
// Leaves out U+20E3, which is part of emojis like 1️⃣
const EFFECTS = /[\u0334-\u0338\u0489\u20D0-\u20E2\u20E4-\u20FF\uFE20-\uFE2F]/gu;
const INVISIBLE = /[\p{Default_Ignorable_Code_Point}--[\u180B-\u180D\u200C\u200D\uFE00-\uFE0F\u{E0020}-\u{E007F}]]/gv;
const LOOSE_JOINERS = /(?<![\p{L}\p{M}\p{Emoji}])[\u200C\u200D]+|(?<=\p{Script=Latin})[\u200C\u200D]+|[\u200C\u200D]+(?![\p{L}\p{Extended_Pictographic}])/gu;
const VISIBLE = /[^\p{Default_Ignorable_Code_Point}\s]/u;


/**
 * Makes a name readable, but keeps emojis and other languages. Removes zalgo, strike-through and invisible characters,
 * and turns fancy fonts into normal letters. Returns an empty string for names that look empty.
 */
export function cleanName(name: string): string {
  const cleaned = name
    .replace(INVISIBLE, '')
    .replace(ZALGO, '')
    .replace(EFFECTS, '')
    .replace(FANCY, toPlain)
    .replace(LOOSE_JOINERS, '')
    .replace(/[\s\u2800]+/g, ' ')
    .trim();
  return VISIBLE.test(cleaned) ? cleaned : '';
}
