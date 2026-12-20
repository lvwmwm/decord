// Module ID: 15345
// Function ID: 15346
// Name: useBoardWidgets
// Dependencies: [19, 15228, 15346, 2]
// Exports: useBoardWidgets

// Module 15345 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 15228 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15346 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
