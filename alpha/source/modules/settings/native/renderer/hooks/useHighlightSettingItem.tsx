// Module ID: 17258
// Function ID: 17259
// Name: useHighlightSettingItem
// Dependencies: [17254, 2]
// Exports: useHighlightSettingItem

// Module 17258 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17254 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
