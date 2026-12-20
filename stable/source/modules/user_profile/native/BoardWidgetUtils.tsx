// Module ID: 15120
// Function ID: 15121
// Name: BoardWidgetUtils
// Dependencies: [7856, 7854, 15002, 7857, 2]
// Exports: hasClipsGalleryWidget, reorderBoardWidgets

// Module 15120 (BoardWidgetUtils)
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7856 */;
import UserProfileClipsGalleryWidgetTypes from "UserProfileClipsGalleryWidgetTypes" /* 7857 */;
import WidgetUtils from "WidgetUtils" /* 15002 */;
import size from "module_2" /* 2 */;

let tmp;
const UserProfileGameWidgetTypes = tmp(7854);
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
