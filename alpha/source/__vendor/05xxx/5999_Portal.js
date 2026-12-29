// Module ID: 5999
// Function ID: 6000
// Name: Portal
// Dependencies: [6000, 6004, 6006, 6001, 6008]

// Module 5999 (Portal)
import _mod6000 from "module_6000" /* 6000 */;
import _mod6001 from "module_6001" /* 6001 */;
import PortalHost from "PortalHost" /* 6004 */;
import PortalProvider from "PortalProvider" /* 6006 */;
import print from "print" /* 6008 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod6000.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod6001.usePortal;
export const enableLogging = print.enableLogging;
