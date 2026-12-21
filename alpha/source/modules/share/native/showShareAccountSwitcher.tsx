// Module ID: 15697
// Function ID: 15698
// Name: showShareAccountSwitcher
// Dependencies: [15547, 5736, 15698, 2127, 2]
// Exports: showShareAccountSwitcher

// Module 15697 (showShareAccountSwitcher)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ShareScreenConstants from "ShareScreenConstants" /* 15547 */;
import size from "module_2" /* 2 */;

let closure_3 = ShareScreenConstants.SHARE_ACCOUNT_SWITCHER_KEY;
const result = size.fileFinishedImporting("modules/share/native/showShareAccountSwitcher.tsx");

export function showShareAccountSwitcher(arg0) {
  let str = arg0;
  if (arg0 === undefined) {
    str = "main";
  }
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15698, dependencyMap.paths), closure_3, { appEntryKey: str });
}
