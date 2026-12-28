import { toLookalike, toPlain } from './letters';


export interface SanitizeOptions {
  /**
   * Turns letters that only look Latin into the ones they look like, so `раураl` written with Cyrillic letters becomes
   * `paypal`. Meant for word filters, as it garbles text that's really Russian or Greek.
   */
  lookalikes?: boolean;
}

const NOT_ASCII = /[^\x00-\x7f]/gu;


/**
 * Turns fancy or accented text into plain ASCII. Returns the fallback when nothing is left, like for text that's only emojis.
 * ```ts
 * sanitize('Crème Brûlée'); // 'Creme Brulee'
 * sanitize('😀', null); // null
 * ```
 */
export function sanitize<T = string>(content: string, fallback: T | string = '', options: SanitizeOptions = {}): string | T {
  return content.replace(NOT_ASCII, options.lookalikes ? toLookalike : toPlain) || fallback;
}
