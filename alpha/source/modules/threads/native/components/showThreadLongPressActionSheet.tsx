// Module ID: 18416
// Function ID: 18417
// Name: showThreadLongPressActionSheet
// Dependencies: [5671, 18417, 2125, 2]
// Exports: default

// Module 18416 (showThreadLongPressActionSheet)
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
  obj.openLazy(asyncRequire(18417, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
