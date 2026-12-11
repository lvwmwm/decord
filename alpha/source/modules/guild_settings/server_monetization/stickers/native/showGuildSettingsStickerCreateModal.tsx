// Module ID: 20598
// Function ID: 20599
// Name: showGuildSettingsStickerCreateModal
// Dependencies: [5668, 5806, 20599, 2125, 2]
// Exports: default

// Module 20598 (showGuildSettingsStickerCreateModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings/server_monetization/stickers/native/showGuildSettingsStickerCreateModal.tsx");

export default function showGuildSettingsStickerCreateModal(merged) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
  const obj2 = ModalActionCreatorsDefault;
  obj2.pushLazy(asyncRequire(20599, dependencyMap.paths), merged, "guild-settings-sticker-create", { presentation: "modal" });
};
