// StatAtlas — National Statistics Explorer, Indonesia edition.
//
// Entry point: the router renders the page for the current hash
// route, and re-renders whenever the hash changes. All content is
// local files; the site makes no network request.

import { render } from './router.js';

window.addEventListener('hashchange', render);
render();
