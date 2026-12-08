// Module ID: 5783
// Function ID: 5784
// Name: Portal
// Dependencies: [5784, 5788, 5790, 5785, 5792]

// Module 5783 (Portal)
import _mod5784 from "module_5784" /* 5784 */;
import _mod5785 from "module_5785" /* 5785 */;
import PortalHost from "PortalHost" /* 5788 */;
import PortalProvider from "PortalProvider" /* 5790 */;
import print from "print" /* 5792 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5784.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5785.usePortal;
export const enableLogging = print.enableLogging;
