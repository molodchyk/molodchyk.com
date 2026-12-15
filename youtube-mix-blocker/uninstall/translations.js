import { createCatalog } from '../../scripts/features/feedback/catalog.js';
import { LOCALE_ALIASES } from './copy/aliases.js';

export const catalog = createCatalog(LOCALE_ALIASES, [
  ['ar ca cs de es', () => import('./copy/group-1.js').then(m => m.LOCALE_COPY_GROUP_1)],
  ['fr hr id ko pl', () => import('./copy/group-2.js').then(m => m.LOCALE_COPY_GROUP_2)],
  ['pt_BR pt_PT ru sv tr', () => import('./copy/group-3.js').then(m => m.LOCALE_COPY_GROUP_3)],
  ['vi zh_TW zh_CN fil hi', () => import('./copy/group-4.js').then(m => m.LOCALE_COPY_GROUP_4)],
  ['it ja ms nl ro', () => import('./copy/group-5.js').then(m => m.LOCALE_COPY_GROUP_5)],
  ['th uk', () => import('./copy/group-6.js').then(m => m.LOCALE_COPY_GROUP_6)],
  ['am az bg bn da el et eu fa fi gu he', () => import('./copy/group-7.js').then(m => m.LOCALE_COPY_GROUP_7)],
  ['hu hy ka kn lt lv mk ml mr ne no', () => import('./copy/group-8.js').then(m => m.LOCALE_COPY_GROUP_8)],
  ['pa si sk sl sq sr sw ta te ur uz', () => import('./copy/group-9.js').then(m => m.LOCALE_COPY_GROUP_9)]
]);

if (typeof document === 'undefined') await catalog.loadAll();
