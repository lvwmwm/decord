// Module ID: 15096
// Function ID: 15097
// Name: useBoardWidgets
// Dependencies: [19, 14975, 15097, 2]
// Exports: useBoardWidgets

// Module 15096 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14975 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15097 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
