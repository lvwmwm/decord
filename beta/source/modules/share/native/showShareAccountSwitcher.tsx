// Module ID: 15814
// Function ID: 15815
// Name: showShareAccountSwitcher
// Dependencies: [15664, 5832, 15815, 2128, 2]
// Exports: showShareAccountSwitcher

// Module 15814 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15664 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15815, dependencyMap.paths), closure_3, { appEntryKey: str });
}
