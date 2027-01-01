// Module ID: 17824
// Function ID: 17825
// Name: openQuestAccessSuspendedBottomSheet
// Dependencies: [5835, 17825, 2128, 2]
// Exports: default, openQuestAccessSuspendedBottomSheetWithOptions

// Module 17824 (openQuestAccessSuspendedBottomSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const QuestAccessSuspendedBottomSheet = "QuestAccessSuspendedBottomSheet";
const result = size.fileFinishedImporting("modules/quests/native/openQuestAccessSuspendedBottomSheet.tsx");

export default function openQuestAccessSuspendedBottomSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17825, dependencyMap.paths), QuestAccessSuspendedBottomSheet, {});
};
export const ACTION_SHEET_KEY = "QuestAccessSuspendedBottomSheet";
export function openQuestAccessSuspendedBottomSheetWithOptions(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17825, dependencyMap.paths), QuestAccessSuspendedBottomSheet, arg0);
}
