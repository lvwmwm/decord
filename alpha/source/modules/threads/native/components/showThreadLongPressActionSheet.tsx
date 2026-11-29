// Module ID: 17857
// Function ID: 17858
// Name: showThreadLongPressActionSheet
// Dependencies: [5257, 17858, 2120, 2]
// Exports: default

// Module 17857 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2120 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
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
  obj.openLazy(asyncRequire(17858, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
