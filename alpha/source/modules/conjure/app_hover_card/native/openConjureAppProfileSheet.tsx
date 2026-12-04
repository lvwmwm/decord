// Module ID: 14926
// Function ID: 14927
// Name: openConjureAppProfileSheet
// Dependencies: [5645, 14927, 2124, 2]
// Exports: default

// Module 14926 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, ticket };
  obj.openLazy(asyncRequire(14927, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
