// Module ID: 10761
// Function ID: 10762
// Name: openChannelLongPressActionSheet
// Dependencies: [5740, 10762, 2126, 2]
// Exports: openChannelLongPressActionSheet

// Module 10761 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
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
  obj.openLazy(combined(2126)(10762, dependencyMap.paths), combined, obj2);
}
