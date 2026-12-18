// Module ID: 5928
// Function ID: 5929
// Name: Portal
// Dependencies: [5929, 5933, 5935, 5930, 5937]

// Module 5928 (Portal)
import _mod5929 from "module_5929" /* 5929 */;
import _mod5930 from "module_5930" /* 5930 */;
import PortalHost from "PortalHost" /* 5933 */;
import PortalProvider from "PortalProvider" /* 5935 */;
import print from "print" /* 5937 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5929.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5930.usePortal;
export const enableLogging = print.enableLogging;
