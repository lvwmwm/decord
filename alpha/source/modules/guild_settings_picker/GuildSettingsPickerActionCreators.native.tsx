// Module ID: 15196
// Function ID: 15197
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5616, 15197, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15196 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15197, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
