// Module ID: 18869
// Function ID: 18870
// Name: showThreadLongPressActionSheet
// Dependencies: [5834, 18870, 2128, 2]
// Exports: default

// Module 18869 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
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
  obj.openLazy(asyncRequire(18870, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
