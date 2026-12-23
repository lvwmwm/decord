// Module ID: 18848
// Function ID: 18849
// Name: showThreadLongPressActionSheet
// Dependencies: [5834, 18849, 2128, 2]
// Exports: default

// Module 18848 (showThreadLongPressActionSheet)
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
  obj.openLazy(asyncRequire(18849, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
