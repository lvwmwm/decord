// Module ID: 20664
// Function ID: 20665
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5645, 5783, 20665, 2124, 2]
// Exports: default

// Module 20664 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20665, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
