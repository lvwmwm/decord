// Module ID: 15271
// Function ID: 15272
// Name: showShareAccountSwitcher
// Dependencies: [15213, 5620, 15272, 2124, 2]
// Exports: showShareAccountSwitcher

// Module 15271 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15213 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15272, dependencyMap.paths), closure_3, { appEntryKey: str });
}
