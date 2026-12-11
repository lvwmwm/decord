// Module ID: 18371
// Function ID: 18372
// Name: showThreadLongPressActionSheet
// Dependencies: [5671, 18372, 2125, 2]
// Exports: default

// Module 18371 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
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
  obj.openLazy(asyncRequire(18372, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
