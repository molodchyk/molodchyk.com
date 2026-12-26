import { execFileSync } from 'node:child_process';
import { root } from '../validation/lib.mjs';

const rootFiles = new Set(['index.html', '404.html', 'site.js', 'styles.css', 'robots.txt', 'sitemap.xml']);
const webFolders = /^(assets|extensions|mail-archive|motionblock|pages|styles|youtube-mix-blocker|scripts\/(app|features|platform))\//;
const webFile = /\.(css|html|js|jpg|jpeg|png|svg|webp|woff2)$/;

// Keep deployment tools, private local files and repository metadata outside the web root.
export function publicFiles() {
  const paths = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' }).split('\0');
  const files = new Map();
  for (const name of paths) {
    if (/^(?:(?:de|uk|vi)\/)?(?:documents|it|hiring)\/index\.html$|^(?:de|uk|vi)\/index\.html$/.test(name)) {
      files.set(name, name);
    } else if (name === 'scripts/deployment/_headers') {
      files.set('_headers', name);
    } else if (rootFiles.has(name) || /^assets\/fonts\/OFL-(?:Manrope|VT323)\.txt$/.test(name)) {
      files.set(name, name);
    } else if (webFolders.test(name)) {
      if (!webFile.test(name) || name.split('/').some(part => part.startsWith('.'))) {
        throw new Error('Review unsupported file before publishing: ' + name);
      }
      files.set(name, name);
    }
  }
  return files;
}
