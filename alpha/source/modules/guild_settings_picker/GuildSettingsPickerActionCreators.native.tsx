// Module ID: 15278
// Function ID: 15279
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5634, 15279, 2125, 2]
// Exports: openGuildSettingsPickerModal

// Module 15278 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15279, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
