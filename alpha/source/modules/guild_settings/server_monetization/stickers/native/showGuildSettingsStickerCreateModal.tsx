// Module ID: 20824
// Function ID: 20825
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5740, 5878, 20825, 2126, 2]
// Exports: default

// Module 20824 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20825, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
