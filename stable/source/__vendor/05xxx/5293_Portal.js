// Module ID: 5293
// Function ID: 5294
// Name: Portal
// Dependencies: [5294, 5298, 5300, 5295, 5302]

// Module 5293 (Portal)
import _mod5294 from "module_5294" /* 5294 */;
import _mod5295 from "module_5295" /* 5295 */;
import PortalHost from "PortalHost" /* 5298 */;
import PortalProvider from "PortalProvider" /* 5300 */;
import print from "print" /* 5302 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5294.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5295.usePortal;
export const enableLogging = print.enableLogging;
