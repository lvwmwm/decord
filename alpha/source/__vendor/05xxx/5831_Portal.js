// Module ID: 5831
// Function ID: 5832
// Name: Portal
// Dependencies: [5832, 5836, 5838, 5833, 5840]

// Module 5831 (Portal)
import _mod5832 from "module_5832" /* 5832 */;
import _mod5833 from "module_5833" /* 5833 */;
import PortalHost from "PortalHost" /* 5836 */;
import PortalProvider from "PortalProvider" /* 5838 */;
import print from "print" /* 5840 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5832.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5833.usePortal;
export const enableLogging = print.enableLogging;
