// Module ID: 5903
// Function ID: 5904
// Name: Portal
// Dependencies: [5904, 5908, 5910, 5905, 5912]

// Module 5903 (Portal)
import _mod5904 from "module_5904" /* 5904 */;
import _mod5905 from "module_5905" /* 5905 */;
import PortalHost from "PortalHost" /* 5908 */;
import PortalProvider from "PortalProvider" /* 5910 */;
import print from "print" /* 5912 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5904.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5905.usePortal;
export const enableLogging = print.enableLogging;
