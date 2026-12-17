// Module ID: 15490
// Function ID: 15491
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5755, 15491, 2127, 2]
// Exports: openGuildSettingsPickerModal

// Module 15490 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15491, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
