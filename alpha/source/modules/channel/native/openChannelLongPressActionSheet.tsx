// Module ID: 10880
// Function ID: 10881
// Name: openChannelLongPressActionSheet
// Dependencies: [5834, 10881, 2128, 2]
// Exports: openChannelLongPressActionSheet

// Module 10880 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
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
  obj.openLazy(combined(2128)(10881, dependencyMap.paths), combined, obj2);
}
