// Module ID: 15508
// Function ID: 15509
// Name: showShareAccountSwitcher
// Dependencies: [15450, 5755, 15509, 2127, 2]
// Exports: showShareAccountSwitcher

// Module 15508 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15450 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15509, dependencyMap.paths), closure_3, { appEntryKey: str });
}
