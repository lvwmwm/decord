// Module ID: 20904
// Function ID: 20905
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5764, 5903, 20905, 2127, 2]
// Exports: default

// Module 20904 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20905, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
