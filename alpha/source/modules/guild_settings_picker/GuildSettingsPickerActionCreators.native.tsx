// Module ID: 15056
// Function ID: 15057
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5581, 15057, 2123, 2]
// Exports: openGuildSettingsPickerModal

// Module 15056 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2123 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15057, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
