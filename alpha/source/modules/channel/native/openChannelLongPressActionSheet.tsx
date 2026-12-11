// Module ID: 10665
// Function ID: 10666
// Name: openChannelLongPressActionSheet
// Dependencies: [5668, 10666, 2125, 2]
// Exports: openChannelLongPressActionSheet

// Module 10665 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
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
  obj.openLazy(combined(2125)(10666, dependencyMap.paths), combined, obj2);
}
