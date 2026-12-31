// Module ID: 17340
// Function ID: 17341
// Name: useHighlightSettingItem
// Dependencies: [17336, 2]
// Exports: useHighlightSettingItem

// Module 17340 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17336 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
