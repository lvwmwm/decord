// Module ID: 15144
// Function ID: 15145
// Name: showShareAccountSwitcher
// Dependencies: [15086, 5645, 15145, 2124, 2]
// Exports: showShareAccountSwitcher

// Module 15144 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15086 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15145, dependencyMap.paths), closure_3, { appEntryKey: str });
}
