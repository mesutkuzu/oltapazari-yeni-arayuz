/* Browser-only preview policy. No cookies, storage, requests, or extension APIs. */
function isOltaPreviewFrame(win) {
  try {
    if (win === win.parent || win.parent !== win.top) return false;
    const page = new URL(win.location.href);
    const parent = new URL(win.parent.location.href);
    const origins = ['https://www.oltapazari.com.tr', 'https://oltapazari.com.tr'];
    if (!origins.includes(page.origin) || parent.origin !== page.origin) return false;
    if (parent.pathname !== '/preview' || parent.search !== '?oltapazariyeni') return false;
    if (/^\/(?:includes|OAsystem|panelModules)(?:\/|$)/i.test(page.pathname)) return false;
    return true;
  } catch {
    return false;
  }
}
