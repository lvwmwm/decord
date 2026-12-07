// Module ID: 17141
// Function ID: 17142
// Name: openQuestAccessSuspendedBottomSheet
// Dependencies: [5617, 17142, 2124, 2]
// Exports: default

// Module 17141 (openQuestAccessSuspendedBottomSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const QuestAccessSuspendedBottomSheet = "QuestAccessSuspendedBottomSheet";
const result = size.fileFinishedImporting("modules/quests/native/openQuestAccessSuspendedBottomSheet.tsx");

export default function openQuestAccessSuspendedBottomSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(17142, dependencyMap.paths), QuestAccessSuspendedBottomSheet, {});
};
export const ACTION_SHEET_KEY = "QuestAccessSuspendedBottomSheet";
