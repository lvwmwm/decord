// Module ID: 15983
// Function ID: 15984
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5835, 15984, 2128, 2]
// Exports: openGuildSettingsPickerModal

// Module 15983 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15984, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
