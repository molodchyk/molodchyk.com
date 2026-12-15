import { createCatalog } from '../../scripts/features/feedback/catalog.js';
import { LOCALE_ALIASES } from './copy/aliases.js';

export const catalog = createCatalog(LOCALE_ALIASES, [
  ['de lt uk zh_CN eu el ml', () => import('./copy/group-1.js').then(m => m.LOCALE_COPY_GROUP_1)],
  ['az sk pa sw pl ar tr', () => import('./copy/group-2.js').then(m => m.LOCALE_COPY_GROUP_2)],
  ['lv sr am es cs kn it', () => import('./copy/group-3.js').then(m => m.LOCALE_COPY_GROUP_3)],
  ['sq bn id uz ur ko ro', () => import('./copy/group-4.js').then(m => m.LOCALE_COPY_GROUP_4)],
  ['ru ka et sv te vi mk', () => import('./copy/group-5.js').then(m => m.LOCALE_COPY_GROUP_5)],
  ['hi fil no he ja hr mr', () => import('./copy/group-6.js').then(m => m.LOCALE_COPY_GROUP_6)],
  ['th da fi ta nl pt_PT si', () => import('./copy/group-7.js').then(m => m.LOCALE_COPY_GROUP_7)],
  ['fa hu hy zh_TW fr bg', () => import('./copy/group-8.js').then(m => m.LOCALE_COPY_GROUP_8)],
  ['ca sl gu ms pt_BR ne', () => import('./copy/group-9.js').then(m => m.LOCALE_COPY_GROUP_9)]
]);

if (typeof document === 'undefined') await catalog.loadAll();
