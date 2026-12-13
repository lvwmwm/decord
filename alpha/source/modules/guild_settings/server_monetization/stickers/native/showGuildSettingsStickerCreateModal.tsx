// Module ID: 20682
// Function ID: 20683
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5671, 5809, 20683, 2125, 2]
// Exports: default

// Module 20682 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20683, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
