// Module ID: 18226
// Function ID: 18227
// Name: showThreadLongPressActionSheet
// Dependencies: [5616, 18227, 2124, 2]
// Exports: default

// Module 18226 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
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
  obj.openLazy(asyncRequire(18227, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
