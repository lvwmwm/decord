// Module ID: 21035
// Function ID: 21036
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5835, 5974, 21036, 2128, 2]
// Exports: default

// Module 21035 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(21036, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
