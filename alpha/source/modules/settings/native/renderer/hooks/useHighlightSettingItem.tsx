// Module ID: 16613
// Function ID: 16614
// Name: useHighlightSettingItem
// Dependencies: [16609, 2]
// Exports: useHighlightSettingItem

// Module 16613 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16609 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
