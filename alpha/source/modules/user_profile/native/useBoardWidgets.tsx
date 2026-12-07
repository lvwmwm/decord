// Module ID: 14999
// Function ID: 15000
// Name: useBoardWidgets
// Dependencies: [19, 14877, 15000, 2]
// Exports: useBoardWidgets

// Module 14999 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14877 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15000 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
