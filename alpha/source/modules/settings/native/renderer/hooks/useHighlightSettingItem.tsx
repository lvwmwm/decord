// Module ID: 16626
// Function ID: 16627
// Name: useHighlightSettingItem
// Dependencies: [16622, 2]
// Exports: useHighlightSettingItem

// Module 16626 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16622 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
