// Module ID: 15304
// Function ID: 15305
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5258, 15305, 2121, 2]
// Exports: openGuildSettingsPickerModal

// Module 15304 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2121 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15305, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
