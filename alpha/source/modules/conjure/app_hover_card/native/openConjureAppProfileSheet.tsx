// Module ID: 15080
// Function ID: 15081
// Name: openConjureAppProfileSheet
// Dependencies: [5634, 15081, 2125, 2]
// Exports: default

// Module 15080 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, ticket };
  obj.openLazy(asyncRequire(15081, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
