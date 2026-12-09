// Module ID: 15000
// Function ID: 15001
// Name: BoardWidgetUtils
// Dependencies: [7791, 7789, 14881, 7792, 2]
// Exports: hasClipsGalleryWidget, reorderBoardWidgets

// Module 15000 (BoardWidgetUtils)
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7791 */;
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes" /* 7792 */;
import WidgetUtils from "WidgetUtils" /* 14881 */;
import size from "module_2" /* 2 */;

let tmp;
const UserProfileGameWidgetTypes = tmp(7789);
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
