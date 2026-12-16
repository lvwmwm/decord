// Module ID: 18521
// Function ID: 18522
// Name: showThreadLongPressActionSheet
// Dependencies: [5740, 18522, 2126, 2]
// Exports: default

// Module 18521 (showThreadLongPressActionSheet)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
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
  obj.openLazy(asyncRequire(18522, dependencyMap.paths), "ThreadLongPressActionSheet", obj2);
};
