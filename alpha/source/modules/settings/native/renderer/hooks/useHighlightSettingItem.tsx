// Module ID: 17210
// Function ID: 17211
// Name: useHighlightSettingItem
// Dependencies: [17206, 2]
// Exports: useHighlightSettingItem

// Module 17210 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17206 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
