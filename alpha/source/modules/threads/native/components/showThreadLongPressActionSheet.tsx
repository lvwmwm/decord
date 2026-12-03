// Module ID: 18079
// Function ID: 18080
// Name: showThreadLongPressActionSheet
// Dependencies: [5581, 18080, 2123, 2]
// Exports: default

// Module 18079 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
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
  obj.openLazy(asyncRequire(18080, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
