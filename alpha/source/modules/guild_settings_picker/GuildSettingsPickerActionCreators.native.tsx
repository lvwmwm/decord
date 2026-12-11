// Module ID: 15322
// Function ID: 15323
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5668, 15323, 2125, 2]
// Exports: openGuildSettingsPickerModal

// Module 15322 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5668 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15323, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
