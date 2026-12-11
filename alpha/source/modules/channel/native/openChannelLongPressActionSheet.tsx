// Module ID: 10674
// Function ID: 10675
// Name: openChannelLongPressActionSheet
// Dependencies: [5671, 10675, 2125, 2]
// Exports: openChannelLongPressActionSheet

// Module 10674 (openChannelLongPressActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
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
  obj.openLazy(combined(2125)(10675, dependencyMap.paths), combined, obj2);
}
