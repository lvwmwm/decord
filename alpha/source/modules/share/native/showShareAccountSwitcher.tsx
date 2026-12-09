// Module ID: 15296
// Function ID: 15297
// Name: showShareAccountSwitcher
// Dependencies: [15238, 5634, 15297, 2125, 2]
// Exports: showShareAccountSwitcher

// Module 15296 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15238 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15297, dependencyMap.paths), closure_3, { appEntryKey: str });
}
