// Module ID: 6618
// Function ID: 6619
// Name: useDisplayNameStylesEnabled
// Dependencies: [19, 5311, 504, 6619, 2]
// Exports: useDisplayNameStylesEnabled

// Module 6618 (useDisplayNameStylesEnabled)
import react from "react" /* 19 */;
import get_initialized from "get initialized" /* 504 */;
import react2 from "react" /* 6619 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import size from "module_2" /* 2 */;

const useContext = react.useContext;
const result = size.fileFinishedImporting("modules/display_name_styles/hooks/useDisplayNameStylesEnabled.tsx");

export function useDisplayNameStylesEnabled() {
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const overrideSettings = obj.useStateFromStores(items, () => AccessibilityStore.displayNameStylesEnabled) || useContext(react2.DisplayNameStylesContext).overrideSettings;
  return overrideSettings;
}
