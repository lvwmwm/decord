// Module ID: 15126
// Function ID: 15127
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5645, 15127, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15126 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15127, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
