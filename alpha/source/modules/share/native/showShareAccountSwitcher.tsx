// Module ID: 16005
// Function ID: 16006
// Name: showShareAccountSwitcher
// Dependencies: [15855, 5835, 16006, 2128, 2]
// Exports: showShareAccountSwitcher

// Module 16005 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15855 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(16006, dependencyMap.paths), closure_3, { appEntryKey: str });
}
