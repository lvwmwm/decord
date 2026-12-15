// Module ID: 15904
// Function ID: 15905
// Name: useIsWidgetLimitReached
// Dependencies: [502, 504, 14997, 15001, 2]
// Exports: default

// Module 15904 (useIsWidgetLimitReached)
import get_initialized from "get initialized" /* 504 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14997 */;
import WidgetUtils from "WidgetUtils" /* 15001 */;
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
