// Module ID: 17201
// Function ID: 17202
// Name: useHighlightSettingItem
// Dependencies: [17197, 2]
// Exports: useHighlightSettingItem

// Module 17201 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17197 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
