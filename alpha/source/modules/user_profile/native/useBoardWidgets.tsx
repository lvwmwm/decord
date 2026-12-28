// Module ID: 15487
// Function ID: 15488
// Name: useBoardWidgets
// Dependencies: [19, 15410, 15488, 2]
// Exports: useBoardWidgets

// Module 15487 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15410 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15488 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
