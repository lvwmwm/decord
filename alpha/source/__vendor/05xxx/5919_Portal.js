// Module ID: 5919
// Function ID: 5920
// Name: Portal
// Dependencies: [5920, 5924, 5926, 5921, 5928]

// Module 5919 (Portal)
import _mod5920 from "module_5920" /* 5920 */;
import _mod5921 from "module_5921" /* 5921 */;
import PortalHost from "PortalHost" /* 5924 */;
import PortalProvider from "PortalProvider" /* 5926 */;
import print from "print" /* 5928 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5920.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5921.usePortal;
export const enableLogging = print.enableLogging;
