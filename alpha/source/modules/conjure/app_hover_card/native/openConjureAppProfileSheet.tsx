// Module ID: 15250
// Function ID: 15251
// Name: openConjureAppProfileSheet
// Dependencies: [5740, 15251, 2126, 2]
// Exports: default

// Module 15250 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, ticket };
  obj.openLazy(asyncRequire(15251, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
