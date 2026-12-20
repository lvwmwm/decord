// Module ID: 16219
// Function ID: 16220
// Name: useIsWidgetLimitReached
// Dependencies: [502, 504, 15228, 10914, 2]
// Exports: default

// Module 16219 (useIsWidgetLimitReached)
import get_initialized from "get initialized" /* 504 */;
import WidgetUtils from "WidgetUtils" /* 10914 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15228 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/hooks/useIsWidgetLimitReached.tsx");

export default function useIsWidgetLimitReached() {
  let id;
  const items = [AuthenticationStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => id.getId());
  const tmp2 = useUserProfileWidgetsDefault(stateFromStores);
  const obj2 = WidgetUtils;
  return obj2.isWidgetLimitReached(tmp2);
};
