// Module ID: 15541
// Function ID: 15542
// Name: useBoardWidgets
// Dependencies: [19, 15464, 15542, 2]
// Exports: useBoardWidgets

// Module 15541 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15464 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15542 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
