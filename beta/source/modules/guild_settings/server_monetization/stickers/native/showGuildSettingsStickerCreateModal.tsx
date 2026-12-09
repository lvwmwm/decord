// Module ID: 20476
// Function ID: 20477
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5619, 5757, 20477, 2124, 2]
// Exports: default

// Module 20476 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20477, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
