import { en, type Dict } from './en';
import { id } from './id';

export type Locale = 'en' | 'id';

const dicts: Record<Locale, Dict> = { en, id };

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}
