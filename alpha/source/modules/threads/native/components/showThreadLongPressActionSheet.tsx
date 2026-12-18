// Module ID: 18666
// Function ID: 18667
// Name: showThreadLongPressActionSheet
// Dependencies: [5764, 18667, 2127, 2]
// Exports: default

// Module 18666 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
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
  obj.openLazy(asyncRequire(18667, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
