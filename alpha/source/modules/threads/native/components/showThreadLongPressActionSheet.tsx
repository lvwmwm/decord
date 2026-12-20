// Module ID: 18726
// Function ID: 18727
// Name: showThreadLongPressActionSheet
// Dependencies: [5736, 18727, 2127, 2]
// Exports: default

// Module 18726 (showThreadLongPressActionSheet)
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
  obj.openLazy(asyncRequire(18727, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
