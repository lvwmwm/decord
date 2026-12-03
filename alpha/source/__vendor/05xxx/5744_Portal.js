// Module ID: 5744
// Function ID: 5745
// Name: Portal
// Dependencies: [5745, 5749, 5751, 5746, 5753]

// Module 5744 (Portal)
import _mod5745 from "module_5745" /* 5745 */;
import _mod5746 from "module_5746" /* 5746 */;
import PortalHost from "PortalHost" /* 5749 */;
import PortalProvider from "PortalProvider" /* 5751 */;
import print from "print" /* 5753 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5745.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5746.usePortal;
export const enableLogging = print.enableLogging;
