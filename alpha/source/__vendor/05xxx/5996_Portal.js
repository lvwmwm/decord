// Module ID: 5996
// Function ID: 5997
// Name: Portal
// Dependencies: [5997, 6001, 6003, 5998, 6005]

// Module 5996 (Portal)
import _mod5997 from "module_5997" /* 5997 */;
import _mod5998 from "module_5998" /* 5998 */;
import PortalHost from "PortalHost" /* 6001 */;
import PortalProvider from "PortalProvider" /* 6003 */;
import print from "print" /* 6005 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5997.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5998.usePortal;
export const enableLogging = print.enableLogging;
