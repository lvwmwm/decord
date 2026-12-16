// Module ID: 15260
// Function ID: 15261
// Name: showShareAccountSwitcher
// Dependencies: [15202, 5619, 15261, 2124, 2]
// Exports: showShareAccountSwitcher

// Module 15260 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15202 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15261, dependencyMap.paths), closure_3, { appEntryKey: str });
}
