// Module ID: 18227
// Function ID: 18228
// Name: showThreadLongPressActionSheet
// Dependencies: [5616, 18228, 2124, 2]
// Exports: default

// Module 18227 (showThreadLongPressActionSheet)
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
  obj.openLazy(asyncRequire(18228, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
