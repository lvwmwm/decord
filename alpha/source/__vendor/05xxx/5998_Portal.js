// Module ID: 5998
// Function ID: 5999
// Name: Portal
// Dependencies: [5999, 6003, 6005, 6000, 6007]

// Module 5998 (Portal)
import _mod5999 from "module_5999" /* 5999 */;
import _mod6000 from "module_6000" /* 6000 */;
import PortalHost from "PortalHost" /* 6003 */;
import PortalProvider from "PortalProvider" /* 6005 */;
import print from "print" /* 6007 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5999.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod6000.usePortal;
export const enableLogging = print.enableLogging;
