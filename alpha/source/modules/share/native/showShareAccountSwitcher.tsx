// Module ID: 15145
// Function ID: 15146
// Name: showShareAccountSwitcher
// Dependencies: [15087, 5645, 15146, 2124, 2]
// Exports: showShareAccountSwitcher

// Module 15145 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15087 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15146, dependencyMap.paths), closure_3, { appEntryKey: str });
}
