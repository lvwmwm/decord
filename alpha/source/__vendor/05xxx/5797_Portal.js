// Module ID: 5797
// Function ID: 5798
// Name: Portal
// Dependencies: [5798, 5802, 5804, 5799, 5806]

// Module 5797 (Portal)
import _mod5798 from "module_5798" /* 5798 */;
import _mod5799 from "module_5799" /* 5799 */;
import PortalHost from "PortalHost" /* 5802 */;
import PortalProvider from "PortalProvider" /* 5804 */;
import print from "print" /* 5806 */;

const PortalHost_export = PortalHost.PortalHost;
const PortalProvider_export = PortalProvider.PortalProvider;

export const Portal = _mod5798.Portal;
export { PortalHost_export as PortalHost };
export { PortalProvider_export as PortalProvider };
export const usePortal = _mod5799.usePortal;
export const enableLogging = print.enableLogging;
