// Module ID: 14891
// Function ID: 14892
// Name: useBoardWidgets
// Dependencies: [19, 14769, 14892, 2]
// Exports: useBoardWidgets

// Module 14891 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14769 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14892 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
