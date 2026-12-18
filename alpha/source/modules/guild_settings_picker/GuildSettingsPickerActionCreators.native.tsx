// Module ID: 15607
// Function ID: 15608
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5764, 15608, 2127, 2]
// Exports: openGuildSettingsPickerModal

// Module 15607 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15608, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
