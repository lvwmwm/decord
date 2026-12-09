// Module ID: 6511
// Function ID: 6512
// Name: useDisplayNameStylesEnabled
// Dependencies: [19, 5205, 504, 6512, 2]
// Exports: useDisplayNameStylesEnabled

// Module 6511 (useDisplayNameStylesEnabled)
import react from "react" /* 19 */;
import get_initialized from "get initialized" /* 504 */;
import react2 from "react" /* 6512 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import size from "module_2" /* 2 */;

const useContext = react.useContext;
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/useDisplayNameStylesEnabled.tsx");

export function useDisplayNameStylesEnabled() {
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const overrideSettings = obj.useStateFromStores(items, () => AccessibilityStore.displayNameStylesEnabled) || useContext(react2.DisplayNameStylesContext).overrideSettings;
  return overrideSettings;
}
