// Module ID: 14889
// Function ID: 14890
// Name: useBoardWidgets
// Dependencies: [19, 14767, 14890, 2]
// Exports: useBoardWidgets

// Module 14889 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14767 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 14890 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
