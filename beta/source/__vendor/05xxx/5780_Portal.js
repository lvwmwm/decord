// Module ID: 5780
// Function ID: 5781
// Name: Portal
// Dependencies: [5781, 5785, 5787, 5782, 5789]

// Module 5780 (Portal)
import _mod5781 from "module_5781" /* 5781 */;
import _mod5782 from "module_5782" /* 5782 */;
import PortalHost from "PortalHost" /* 5785 */;
import PortalProvider from "PortalProvider" /* 5787 */;
import print from "print" /* 5789 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5781.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5782.usePortal;
export const enableLogging = print.enableLogging;
