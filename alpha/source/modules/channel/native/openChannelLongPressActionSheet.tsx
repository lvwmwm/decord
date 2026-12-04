// Module ID: 10519
// Function ID: 10520
// Name: openChannelLongPressActionSheet
// Dependencies: [5645, 10520, 2124, 2]
// Exports: openChannelLongPressActionSheet

// Module 10519 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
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
  obj.openLazy(combined(2124)(10520, dependencyMap.paths), combined, obj2);
}
