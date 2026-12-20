// Module ID: 15670
// Function ID: 15671
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5736, 15671, 2127, 2]
// Exports: openGuildSettingsPickerModal

// Module 15670 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15671, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
