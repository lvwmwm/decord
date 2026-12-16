// Module ID: 18517
// Function ID: 18518
// Name: showThreadLongPressActionSheet
// Dependencies: [5740, 18518, 2126, 2]
// Exports: default

// Module 18517 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/threads/native/components/showThreadLongPressActionSheet.tsx");

export default function showThreadLongPressActionSheet(channelId) {
  let obj = ActionSheetActionCreatorsDefault;
  const obj2 = {
    channelId,
    onClose() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet("ThreadLongPressActionSheet");
    }
  };
  obj.openLazy(asyncRequire(18518, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
