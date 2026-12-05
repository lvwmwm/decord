// Module ID: 5779
// Function ID: 5780
// Name: Portal
// Dependencies: [5780, 5784, 5786, 5781, 5788]

// Module 5779 (Portal)
import _mod5780 from "module_5780" /* 5780 */;
import _mod5781 from "module_5781" /* 5781 */;
import PortalHost from "PortalHost" /* 5784 */;
import PortalProvider from "PortalProvider" /* 5786 */;
import print from "print" /* 5788 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5780.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5781.usePortal;
export const enableLogging = print.enableLogging;
