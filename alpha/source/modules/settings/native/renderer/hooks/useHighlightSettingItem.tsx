// Module ID: 16490
// Function ID: 16491
// Name: useHighlightSettingItem
// Dependencies: [16486, 2]
// Exports: useHighlightSettingItem

// Module 16490 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16486 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
