// Module ID: 15127
// Function ID: 15128
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5645, 15128, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15127 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15128, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
