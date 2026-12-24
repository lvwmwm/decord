// Module ID: 15792
// Function ID: 15793
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5832, 15793, 2128, 2]
// Exports: openGuildSettingsPickerModal

// Module 15792 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15793, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
