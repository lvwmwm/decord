// Module ID: 18560
// Function ID: 18561
// Name: showThreadLongPressActionSheet
// Dependencies: [5755, 18561, 2127, 2]
// Exports: default

// Module 18560 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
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
  obj.openLazy(asyncRequire(18561, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
