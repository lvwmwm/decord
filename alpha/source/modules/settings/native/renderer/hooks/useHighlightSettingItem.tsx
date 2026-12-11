// Module ID: 16723
// Function ID: 16724
// Name: useHighlightSettingItem
// Dependencies: [16719, 2]
// Exports: useHighlightSettingItem

// Module 16723 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16719 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
