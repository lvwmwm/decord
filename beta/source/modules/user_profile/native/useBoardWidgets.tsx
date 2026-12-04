// Module ID: 14744
// Function ID: 14745
// Name: useBoardWidgets
// Dependencies: [19, 14633, 14745, 2]
// Exports: useBoardWidgets

// Module 14744 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14633 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14745 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(stateFromStores) {
  const tmp = useUserProfileWidgetsDefault(stateFromStores);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
