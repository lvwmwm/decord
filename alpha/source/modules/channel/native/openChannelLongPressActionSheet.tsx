// Module ID: 10629
// Function ID: 10630
// Name: openChannelLongPressActionSheet
// Dependencies: [5634, 10630, 2125, 2]
// Exports: openChannelLongPressActionSheet

// Module 10629 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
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
  obj.openLazy(combined(2125)(10630, dependencyMap.paths), combined, obj2);
}
