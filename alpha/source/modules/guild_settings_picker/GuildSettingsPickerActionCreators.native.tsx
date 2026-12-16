// Module ID: 15453
// Function ID: 15454
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5740, 15454, 2126, 2]
// Exports: openGuildSettingsPickerModal

// Module 15453 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15454, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
