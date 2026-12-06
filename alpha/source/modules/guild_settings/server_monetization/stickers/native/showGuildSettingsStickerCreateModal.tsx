// Module ID: 20428
// Function ID: 20429
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5616, 5754, 20429, 2124, 2]
// Exports: default

// Module 20428 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20429, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
