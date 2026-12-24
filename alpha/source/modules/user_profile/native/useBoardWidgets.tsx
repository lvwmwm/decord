// Module ID: 15479
// Function ID: 15480
// Name: useBoardWidgets
// Dependencies: [19, 15402, 15480, 2]
// Exports: useBoardWidgets

// Module 15479 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15402 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15480 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
