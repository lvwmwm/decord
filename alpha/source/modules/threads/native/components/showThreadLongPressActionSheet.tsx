// Module ID: 18267
// Function ID: 18268
// Name: showThreadLongPressActionSheet
// Dependencies: [5617, 18268, 2124, 2]
// Exports: default

// Module 18267 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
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
  obj.openLazy(asyncRequire(18268, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
