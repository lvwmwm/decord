// Module ID: 18144
// Function ID: 18145
// Name: showThreadLongPressActionSheet
// Dependencies: [5645, 18145, 2124, 2]
// Exports: default

// Module 18144 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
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
  obj.openLazy(asyncRequire(18145, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
