// Module ID: 15074
// Function ID: 15075
// Name: showShareAccountSwitcher
// Dependencies: [15016, 5581, 15075, 2123, 2]
// Exports: showShareAccountSwitcher

// Module 15074 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15016 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15075, dependencyMap.paths), closure_3, { appEntryKey: str });
}
