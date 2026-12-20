// Module ID: 15692
// Function ID: 15693
// Name: showShareAccountSwitcher
// Dependencies: [15542, 5736, 15693, 2127, 2]
// Exports: showShareAccountSwitcher

// Module 15692 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15542 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15693, dependencyMap.paths), closure_3, { appEntryKey: str });
}
