// Module ID: 20585
// Function ID: 20586
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5581, 5719, 20586, 2123, 2]
// Exports: default

// Module 20585 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20586, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
