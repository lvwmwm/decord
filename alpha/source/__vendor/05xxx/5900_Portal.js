// Module ID: 5900
// Function ID: 5901
// Name: Portal
// Dependencies: [5901, 5905, 5907, 5902, 5909]

// Module 5900 (Portal)
import _mod5901 from "module_5901" /* 5901 */;
import _mod5902 from "module_5902" /* 5902 */;
import PortalHost from "PortalHost" /* 5905 */;
import PortalProvider from "PortalProvider" /* 5907 */;
import print from "print" /* 5909 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5901.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5902.usePortal;
export const enableLogging = print.enableLogging;
