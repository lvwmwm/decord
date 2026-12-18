// Module ID: 12576
// Function ID: 12577
// Name: openConjureAppProfileSheet
// Dependencies: [5764, 12577, 2127, 2]
// Exports: default

// Module 12576 (openConjureAppProfileSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const ConjureAppProfileSheet = "ConjureAppProfileSheet";
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/openConjureAppProfileSheet.tsx");

export default function openConjureAppProfileSheet(applicationId, guildId, ticket, channelId) {
  const obj = ActionSheetActionCreatorsDefault;
  const obj2 = { applicationId, guildId, channelId, ticket };
  obj.openLazy(asyncRequire(12577, dependencyMap.paths), ConjureAppProfileSheet, obj2);
};
export const CONJURE_APP_PROFILE_SHEET_KEY = "ConjureAppProfileSheet";
