// Module ID: 18350
// Function ID: 18351
// Name: showThreadLongPressActionSheet
// Dependencies: [5668, 18351, 2125, 2]
// Exports: default

// Module 18350 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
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
  obj.openLazy(asyncRequire(18351, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
