// Module ID: 15806
// Function ID: 15807
// Name: GuildSettingsPickerActionCreators
// Dependencies: [5834, 15807, 2128, 2]
// Exports: openGuildSettingsPickerModal

// Module 15806 (GuildSettingsPickerActionCreators)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_settings_picker/GuildSettingsPickerActionCreators.native.tsx");

export function openGuildSettingsPickerModal(arg0) {
  const obj = ActionSheetActionCreatorsDefault;
  obj.openLazy(asyncRequire(15807, dependencyMap.paths), "GuildSettingsPickerBottomSheet", arg0);
}
