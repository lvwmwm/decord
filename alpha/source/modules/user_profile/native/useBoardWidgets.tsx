// Module ID: 14819
// Function ID: 14820
// Name: useBoardWidgets
// Dependencies: [19, 14700, 14820, 2]
// Exports: useBoardWidgets

// Module 14819 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14700 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14820 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(stateFromStores) {
  const tmp = useUserProfileWidgetsDefault(stateFromStores);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
