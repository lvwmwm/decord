// Module ID: 14685
// Function ID: 14686
// Name: useBoardWidgets
// Dependencies: [19, 14574, 14686, 2]
// Exports: useBoardWidgets

// Module 14685 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14574 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14686 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(stateFromStores) {
  const tmp = useUserProfileWidgetsDefault(stateFromStores);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
