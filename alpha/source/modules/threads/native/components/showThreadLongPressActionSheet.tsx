// Module ID: 18723
// Function ID: 18724
// Name: showThreadLongPressActionSheet
// Dependencies: [5736, 18724, 2127, 2]
// Exports: default

// Module 18723 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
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
  obj.openLazy(asyncRequire(18724, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
