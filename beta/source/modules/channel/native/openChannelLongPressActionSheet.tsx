// Module ID: 10608
// Function ID: 10609
// Name: openChannelLongPressActionSheet
// Dependencies: [5619, 10609, 2124, 2]
// Exports: openChannelLongPressActionSheet

// Module 10608 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/channel/native/openChannelLongPressActionSheet.tsx");

export function openChannelLongPressActionSheet(id) {
  const combined = "ChannelLongPress-" + id;
  let obj = ActionSheetActionCreatorsDefault;
  const obj2 = {
    channelId: id,
    onClose() {
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(combined);
    }
  };
  obj.openLazy(combined(2124)(10609, dependencyMap.paths), combined, obj2);
}
