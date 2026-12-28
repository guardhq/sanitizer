import unidecode from 'unidecode';
import latinize from 'latinize';


const MAX_CACHED = 4096;

const LOOKALIKES = byCharacter({
  A: 'ΑАᎪᗩ', B: 'ΒВᏴᗷ', C: 'ϹСᏟᑕ', D: 'Ꭰᗞᗪ', E: 'ΕЕᎬᕮ', F: 'Ϝᖴ', G: 'ԌᏀ', H: 'ΗНᎻᕼ', I: 'ΙІӀ', J: 'ЈᎫᒍ',
  K: 'ΚКᏦ', L: 'Ꮮᒪ', M: 'ΜМᎷᗰ', N: 'Νᑎ', O: 'ΟО', P: 'ΡРᏢᑭ', Q: 'Ԛ', R: 'ᏒᎡᖇ', S: 'ЅᏚᔕ', T: 'ΤТᎢ',
  U: 'ᑌ', V: 'ѴᏙᐯ', W: 'ԜᎳᗯ', X: 'ΧХ᙭', Y: 'ΥУҮ', Z: 'ΖᏃ',
  a: 'αа', b: 'βв', c: 'ϲс', d: 'ԁ', e: 'εе', h: 'нһ', i: 'ιі', j: 'ϳј', k: 'κк', l: 'ӏ', m: 'м', n: 'η',
  o: 'οσо', p: 'ρр', q: 'ԛ', s: 'ѕ', t: 'τт', u: 'υ', v: 'νѵ', w: 'ωԝ', x: 'χх', y: 'γуү',
});

const EXTRAS = new Map([
  ...letters('🅐'), ...letters('🅰'),
  ...numbers('❶', 1, 10), ...numbers('➀', 1, 10), ...numbers('➊', 1, 10), ...numbers('⓫', 11, 20), ...numbers('⓿', 0, 0),
  ['Ё', 'E'], ['ё', 'e'], ['Ə', 'E'], ['ə', 'e'], ['\u2028', '\n'], ['\u2029', '\n'],
]);

const INVISIBLE = /\p{Default_Ignorable_Code_Point}/u;


export const toPlain = cached((character) => {
  if (INVISIBLE.test(character)) return '';
  return EXTRAS.get(character) ?? latinize.characters[character] ?? Array.from(character.normalize('NFKC'), transliterate).join('');
});

export const toLookalike = cached((character) => {
  const letter = character.normalize('NFKD').replace(/\p{M}/gu, '');
  return LOOKALIKES.get(character) ?? LOOKALIKES.get(letter) ?? toPlain(character);
});


function cached(convert: (character: string) => string): (character: string) => string {
  const known = new Map<string, string>();
  return (character) => {
    let text = known.get(character);
    if (text === undefined) {
      text = convert(character);
      if (known.size >= MAX_CACHED) known.clear();
      known.set(character, text);
    }
    return text;
  };
}

function transliterate(character: string): string {
  if (character < '\x80') return character;
  return latinize.characters[character] ?? unidecode(character).replace(/\[\?\]|undefined/g, '');
}

function byCharacter(groups: Record<string, string>): Map<string, string> {
  return new Map(Object.entries(groups).flatMap(([letter, characters]) => Array.from(characters, character => [character, letter] as const)));
}

function letters(first: string): [string, string][] {
  return Array.from({ length: 26 }, (_, i) => [String.fromCodePoint(first.codePointAt(0)! + i), String.fromCharCode(65 + i)]);
}

function numbers(first: string, from: number, to: number): [string, string][] {
  return Array.from({ length: to - from + 1 }, (_, i) => [String.fromCodePoint(first.codePointAt(0)! + i), `${from + i}`]);
}
