// Module ID: 15827
// Function ID: 15828
// Name: showShareAccountSwitcher
// Dependencies: [15677, 5834, 15828, 2128, 2]
// Exports: showShareAccountSwitcher

// Module 15827 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15677 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15828, dependencyMap.paths), closure_3, { appEntryKey: str });
}
