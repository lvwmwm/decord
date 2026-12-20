// Module ID: 15363
// Function ID: 15364
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5671, 15364, 2125, 2]
// Exports: openGuildSettingsPickerModal

// Module 15363 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15364, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
