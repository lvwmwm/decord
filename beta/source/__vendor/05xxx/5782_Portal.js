// Module ID: 5782
// Function ID: 5783
// Name: Portal
// Dependencies: [5783, 5787, 5789, 5784, 5791]

// Module 5782 (Portal)
import _mod5783 from "module_5783" /* 5783 */;
import _mod5784 from "module_5784" /* 5784 */;
import PortalHost from "PortalHost" /* 5787 */;
import PortalProvider from "PortalProvider" /* 5789 */;
import print from "print" /* 5791 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5783.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5784.usePortal;
export const enableLogging = print.enableLogging;
