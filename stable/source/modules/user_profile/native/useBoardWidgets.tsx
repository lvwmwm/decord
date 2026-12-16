// Module ID: 15001
// Function ID: 15002
// Name: useBoardWidgets
// Dependencies: [19, 14879, 15002, 2]
// Exports: useBoardWidgets

// Module 15001 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14879 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15002 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
