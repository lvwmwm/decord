// Module ID: 20858
// Function ID: 20859
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5755, 5894, 20859, 2127, 2]
// Exports: default

// Module 20858 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20859, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
