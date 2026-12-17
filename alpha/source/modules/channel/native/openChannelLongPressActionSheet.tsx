// Module ID: 10771
// Function ID: 10772
// Name: openChannelLongPressActionSheet
// Dependencies: [5755, 10772, 2127, 2]
// Exports: openChannelLongPressActionSheet

// Module 10771 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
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
  obj.openLazy(combined(2127)(10772, dependencyMap.paths), combined, obj2);
}
