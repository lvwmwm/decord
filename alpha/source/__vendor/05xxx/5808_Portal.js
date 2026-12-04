// Module ID: 5808
// Function ID: 5809
// Name: Portal
// Dependencies: [5809, 5813, 5815, 5810, 5817]

// Module 5808 (Portal)
import _mod5809 from "module_5809" /* 5809 */;
import _mod5810 from "module_5810" /* 5810 */;
import PortalHost from "PortalHost" /* 5813 */;
import PortalProvider from "PortalProvider" /* 5815 */;
import print from "print" /* 5817 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5809.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5810.usePortal;
export const enableLogging = print.enableLogging;
