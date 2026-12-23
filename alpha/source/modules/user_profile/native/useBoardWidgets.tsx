// Module ID: 15468
// Function ID: 15469
// Name: useBoardWidgets
// Dependencies: [19, 15391, 15469, 2]
// Exports: useBoardWidgets

// Module 15468 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15391 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15469 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
