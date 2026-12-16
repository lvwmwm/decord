// Module ID: 15242
// Function ID: 15243
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5619, 15243, 2124, 2]
// Exports: openGuildSettingsPickerModal

// Module 15242 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15243, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
