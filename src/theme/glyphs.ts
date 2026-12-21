/**
 * Major Mono Display has two forms per letter: typed in lowercase it renders clean capitals,
 * typed in uppercase it renders stylised alternates. Only these letters use the stylised form
 * (chosen in the design lab): "Maël Rabot" becomes "MAël rAbot".
 */
export const STYLISED = 'argvwxm';

/** Text to render in the display font. */
export const mm = (text: string): string =>
  [...text.toLowerCase()].map((c) => (STYLISED.includes(c) ? c.toUpperCase() : c)).join('');
