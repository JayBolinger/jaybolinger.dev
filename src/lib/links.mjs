// Internal links. The live site uses clean URLs (/projects/soc-lab/). A file-based build
// (ARTIFACT=1) turns them into relative .html paths so the pages also work as plain files.
const fileMode = process.env.ARTIFACT === '1';

/** '/' -> 'index.html', '/about/' -> 'about.html', '/projects/soc-lab/' -> 'projects/soc-lab.html' */
function fileFor(path) {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean === '' ? 'index.html' : `${clean}.html`;
}

function upFrom(path) {
  return '../'.repeat(fileFor(path).split('/').length - 1);
}

/** Returns a function that links from the page at `from` to another page's site path. */
export function linker(from) {
  return (to) => {
    if (!fileMode) return to;
    const [target, hash] = to.split('#');
    return upFrom(from) + fileFor(target) + (hash ? `#${hash}` : '');
  };
}

/** Links a file in public/ (a PDF, the favicon, a font) from the page at `from`. */
export function asset(file, from) {
  return fileMode ? upFrom(from) + file.replace(/^\/+/, '') : file;
}
