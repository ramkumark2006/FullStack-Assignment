
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/full-stack-assignment-2/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/full-stack-assignment-2"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 762, hash: '4d9c17dd1a595c8d06ab09f209fe6239020dddeda6e86319f6b0f12ed9ef6564', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 962, hash: '284b852ef3de70b65a1afd6c95ea1f8d97a2433b0c33b3139ad3554b54a0fb0f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 3525, hash: '7458f3f033deef99a30fcc45044d77fe5fd400e7cbed2950d6138657030599de', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles.css': {size: 767, hash: 'n2podqiQ4iU', text: () => import('./assets-chunks/styles_css.mjs').then(m => m.default)}
  },
};
