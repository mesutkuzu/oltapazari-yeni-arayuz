/* Browser-only preview policy. No cookies, storage, requests, or extension APIs. */
function oltaPreviewFrameReason(win) {
  try {
    // Legacy page scripts can shadow the replaceable window.parent property.
    // Use the actual DOM frame owner rather than a page-owned global alias.
    const frame = win.document.defaultView.frameElement;
    if (!frame) return 'top-level';
    const parentDocument = frame.ownerDocument;
    if (parentDocument.defaultView.frameElement) return 'nested-frame';
    if (!frame.closest('#demo-iframe-holder')) return 'different-frame';
    const page = new URL(win.location.href);
    const parent = new URL(parentDocument.location.href);
    const origins = ['https://www.oltapazari.com.tr', 'https://oltapazari.com.tr'];
    if (!origins.includes(page.origin) || parent.origin !== page.origin) return 'different-origin';
    if (parent.pathname !== '/preview' || parent.search !== '?oltapazariyeni') return 'different-preview';
    if (/^\/(?:includes|OAsystem|panelModules)(?:\/|$)/i.test(page.pathname)) return 'excluded-path';
    return 'allowed';
  } catch {
    return 'inaccessible-frame';
  }
}
function isOltaPreviewFrame(win) {
  return oltaPreviewFrameReason(win) === 'allowed';
}
