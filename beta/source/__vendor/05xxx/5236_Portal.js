// Module ID: 5236
// Function ID: 5237
// Name: Portal
// Dependencies: [5237, 5241, 5243, 5238, 5245]

// Module 5236 (Portal)
import _mod5237 from "module_5237" /* 5237 */;
import _mod5238 from "module_5238" /* 5238 */;
import PortalHost from "PortalHost" /* 5241 */;
import PortalProvider from "PortalProvider" /* 5243 */;
import print from "print" /* 5245 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5237.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5238.usePortal;
export const enableLogging = print.enableLogging;
