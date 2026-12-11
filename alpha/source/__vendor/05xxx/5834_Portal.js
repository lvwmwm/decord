// Module ID: 5834
// Function ID: 5835
// Name: Portal
// Dependencies: [5835, 5839, 5841, 5836, 5843]

// Module 5834 (Portal)
import _mod5835 from "module_5835" /* 5835 */;
import _mod5836 from "module_5836" /* 5836 */;
import PortalHost from "PortalHost" /* 5839 */;
import PortalProvider from "PortalProvider" /* 5841 */;
import print from "print" /* 5843 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5835.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5836.usePortal;
export const enableLogging = print.enableLogging;
