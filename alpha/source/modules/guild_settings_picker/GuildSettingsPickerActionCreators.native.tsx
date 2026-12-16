// Module ID: 15451
// Function ID: 15452
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5740, 15452, 2126, 2]
// Exports: openGuildSettingsPickerModal

// Module 15451 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15452, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
