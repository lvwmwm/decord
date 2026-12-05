// Module ID: 6520
// Function ID: 6521
// Name: useDisplayNameStylesEnabled
// Dependencies: [19, 5219, 504, 6521, 2]
// Exports: useDisplayNameStylesEnabled

// Module 6520 (useDisplayNameStylesEnabled)
import react from "react" /* 19 */;
import get_initialized from "get initialized" /* 504 */;
import react2 from "react" /* 6521 */;
import AccessibilityStore from "AccessibilityStore" /* 5219 */;
import size from "module_2" /* 2 */;

const useContext = react.useContext;
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/useDisplayNameStylesEnabled.tsx");

export function useDisplayNameStylesEnabled() {
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const overrideSettings = obj.useStateFromStores(items, () => AccessibilityStore.displayNameStylesEnabled) || useContext(react2.DisplayNameStylesContext).overrideSettings;
  return overrideSettings;
}
