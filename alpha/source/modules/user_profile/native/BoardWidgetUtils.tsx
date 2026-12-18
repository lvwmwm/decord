// Module ID: 15280
// Function ID: 15281
// Name: BoardWidgetUtils
// Dependencies: [7957, 7955, 15162, 7958, 2]
// Exports: hasClipsGalleryWidget, reorderBoardWidgets

// Module 15280 (BoardWidgetUtils)
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7957 */;
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes" /* 7958 */;
import WidgetUtils from "WidgetUtils" /* 15162 */;
import size from "module_2" /* 2 */;

let tmp;
const UserProfileGameWidgetTypes = tmp(7955);
function isBoardWidget(widget) {
  let isGameWidgetResult = widget instanceof UserProfileApplicationWidgetTypes.ApplicationWidget;
  if (!isGameWidgetResult) {
    const tmpResult = UserProfileGameWidgetTypes;
    isGameWidgetResult = tmpResult.isGameWidget(widget);
  }
  return isGameWidgetResult;
}
let result = size.fileFinishedImporting("modules/user_profile/native/BoardWidgetUtils.tsx");

export { isBoardWidget };
export function reorderBoardWidgets(dragIndex, dropIndex) {
  const obj = WidgetUtils;
  const result = obj.reorderMovableWidgets(isBoardWidget, dragIndex, dropIndex);
}
export function hasClipsGalleryWidget(arr) {
  return arr.some((item) => item instanceof UserProfileClipsGalleryWidgetTypes.ClipsGalleryWidget);
}
