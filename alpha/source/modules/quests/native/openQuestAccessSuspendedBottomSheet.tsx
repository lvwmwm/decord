// Module ID: 17730
// Function ID: 17731
// Name: openQuestAccessSuspendedBottomSheet
// Dependencies: [5835, 17731, 2128, 2]
// Exports: default, openQuestAccessSuspendedBottomSheetWithOptions

// Module 17730 (openQuestAccessSuspendedBottomSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const QuestAccessSuspendedBottomSheet = "QuestAccessSuspendedBottomSheet";
const result = size.fileFinishedImporting("modules/quests/native/openQuestAccessSuspendedBottomSheet.tsx");

export default function openQuestAccessSuspendedBottomSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17731, dependencyMap.paths), QuestAccessSuspendedBottomSheet, {});
};
export const ACTION_SHEET_KEY = "QuestAccessSuspendedBottomSheet";
export function openQuestAccessSuspendedBottomSheetWithOptions(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17731, dependencyMap.paths), QuestAccessSuspendedBottomSheet, arg0);
}
