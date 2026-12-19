// Module ID: 15689
// Function ID: 15690
// Name: showShareAccountSwitcher
// Dependencies: [15539, 5736, 15690, 2127, 2]
// Exports: showShareAccountSwitcher

// Module 15689 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15539 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15690, dependencyMap.paths), closure_3, { appEntryKey: str });
}
