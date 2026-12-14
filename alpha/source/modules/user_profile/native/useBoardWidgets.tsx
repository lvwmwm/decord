// Module ID: 15118
// Function ID: 15119
// Name: useBoardWidgets
// Dependencies: [19, 14997, 15119, 2]
// Exports: useBoardWidgets

// Module 15118 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14997 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15119 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
