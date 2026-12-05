// Module ID: 20426
// Function ID: 20427
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5616, 5754, 20427, 2124, 2]
// Exports: default

// Module 20426 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20427, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
