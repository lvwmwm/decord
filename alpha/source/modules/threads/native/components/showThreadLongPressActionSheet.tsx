// Module ID: 18883
// Function ID: 18884
// Name: showThreadLongPressActionSheet
// Dependencies: [5835, 18884, 2128, 2]
// Exports: default

// Module 18883 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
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
  obj.openLazy(asyncRequire(18884, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
