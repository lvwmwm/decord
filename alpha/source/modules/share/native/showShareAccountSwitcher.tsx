// Module ID: 15377
// Function ID: 15378
// Name: showShareAccountSwitcher
// Dependencies: [15319, 5671, 15378, 2125, 2]
// Exports: showShareAccountSwitcher

// Module 15377 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15319 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15378, dependencyMap.paths), closure_3, { appEntryKey: str });
}
