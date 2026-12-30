// Module ID: 17789
// Function ID: 17790
// Name: openQuestAccessSuspendedBottomSheet
// Dependencies: [5835, 17790, 2128, 2]
// Exports: default, openQuestAccessSuspendedBottomSheetWithOptions

// Module 17789 (openQuestAccessSuspendedBottomSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const QuestAccessSuspendedBottomSheet = "QuestAccessSuspendedBottomSheet";
const result = size.fileFinishedImporting("modules/quests/native/openQuestAccessSuspendedBottomSheet.tsx");

export default function openQuestAccessSuspendedBottomSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17790, dependencyMap.paths), QuestAccessSuspendedBottomSheet, {});
};
export const ACTION_SHEET_KEY = "QuestAccessSuspendedBottomSheet";
export function openQuestAccessSuspendedBottomSheetWithOptions(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17790, dependencyMap.paths), QuestAccessSuspendedBottomSheet, arg0);
}
