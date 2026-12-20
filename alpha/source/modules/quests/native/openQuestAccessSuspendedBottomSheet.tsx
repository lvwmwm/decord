// Module ID: 17573
// Function ID: 17574
// Name: openQuestAccessSuspendedBottomSheet
// Dependencies: [5736, 17574, 2127, 2]
// Exports: default, openQuestAccessSuspendedBottomSheetWithOptions

// Module 17573 (openQuestAccessSuspendedBottomSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const QuestAccessSuspendedBottomSheet = "QuestAccessSuspendedBottomSheet";
const result = size.fileFinishedImporting("modules/quests/native/openQuestAccessSuspendedBottomSheet.tsx");

export default function openQuestAccessSuspendedBottomSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17574, dependencyMap.paths), QuestAccessSuspendedBottomSheet, {});
};
export const ACTION_SHEET_KEY = "QuestAccessSuspendedBottomSheet";
export function openQuestAccessSuspendedBottomSheetWithOptions(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17574, dependencyMap.paths), QuestAccessSuspendedBottomSheet, arg0);
}
