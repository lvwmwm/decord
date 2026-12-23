// Module ID: 15794
// Function ID: 15795
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5834, 15795, 2128, 2]
// Exports: openGuildSettingsPickerModal

// Module 15794 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15795, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
