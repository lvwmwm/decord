// Module ID: 15240
// Function ID: 15241
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5617, 15241, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15240 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5617 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15241, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
