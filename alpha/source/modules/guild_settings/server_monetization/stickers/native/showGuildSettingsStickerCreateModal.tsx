// Module ID: 20860
// Function ID: 20861
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5736, 5875, 20861, 2127, 2]
// Exports: default

// Module 20860 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20861, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
