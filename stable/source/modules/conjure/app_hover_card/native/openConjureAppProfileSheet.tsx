// Module ID: 15043
// Function ID: 15044
// Name: openConjureAppProfileSheet
// Dependencies: [5619, 15044, 2124, 2]
// Exports: default

// Module 15043 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, ticket };
  obj.openLazy(asyncRequire(15044, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
