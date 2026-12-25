// Module ID: 21006
// Function ID: 21007
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5834, 5973, 21007, 2128, 2]
// Exports: default

// Module 21006 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(21007, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
