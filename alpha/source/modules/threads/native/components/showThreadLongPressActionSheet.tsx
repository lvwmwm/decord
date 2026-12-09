// Module ID: 18305
// Function ID: 18306
// Name: showThreadLongPressActionSheet
// Dependencies: [5634, 18306, 2125, 2]
// Exports: default

// Module 18305 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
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
  obj.openLazy(asyncRequire(18306, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
