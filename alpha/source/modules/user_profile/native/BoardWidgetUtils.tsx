// Module ID: 14956
// Function ID: 14957
// Name: BoardWidgetUtils
// Dependencies: [7790, 7788, 14837, 7791, 2]
// Exports: hasClipsGalleryWidget, reorderBoardWidgets

// Module 14956 (BoardWidgetUtils)
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7790 */;
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes" /* 7791 */;
import WidgetUtils from "WidgetUtils" /* 14837 */;
import size from "module_2" /* 2 */;

let tmp;
const UserProfileGameWidgetTypes = tmp(7788);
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
