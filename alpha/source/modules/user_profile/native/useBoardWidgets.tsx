// Module ID: 14955
// Function ID: 14956
// Name: useBoardWidgets
// Dependencies: [19, 14833, 14956, 2]
// Exports: useBoardWidgets

// Module 14955 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14833 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14956 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
