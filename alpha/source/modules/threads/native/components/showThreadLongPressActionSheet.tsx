// Module ID: 18861
// Function ID: 18862
// Name: showThreadLongPressActionSheet
// Dependencies: [5834, 18862, 2128, 2]
// Exports: default

// Module 18861 (showThreadLongPressActionSheet)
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
  obj.openLazy(asyncRequire(18862, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
