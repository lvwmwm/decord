// Module ID: 15012
// Function ID: 15013
// Name: useBoardWidgets
// Dependencies: [19, 14890, 15013, 2]
// Exports: useBoardWidgets

// Module 15012 (useBoardWidgets)
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14890 */;
import BoardWidgetUtils from "BoardWidgetUtils" /* 15013 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/user_profile/native/useBoardWidgets.tsx");

export function useBoardWidgets(currentUserId) {
  const tmp = useUserProfileWidgetsDefault(currentUserId);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useMemo(() => closure_0.filter(BoardWidgetUtils.isBoardWidget), items);
}
