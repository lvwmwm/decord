// Module ID: 15253
// Function ID: 15254
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5620, 15254, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15253 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15254, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
