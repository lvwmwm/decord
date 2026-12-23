// Module ID: 15816
// Function ID: 15817
// Name: showShareAccountSwitcher
// Dependencies: [15666, 5834, 15817, 2128, 2]
// Exports: showShareAccountSwitcher

// Module 15816 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15666 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15817, dependencyMap.paths), closure_3, { appEntryKey: str });
}
