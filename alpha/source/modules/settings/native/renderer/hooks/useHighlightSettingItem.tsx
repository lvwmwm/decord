// Module ID: 16850
// Function ID: 16851
// Name: useHighlightSettingItem
// Dependencies: [16846, 2]
// Exports: useHighlightSettingItem

// Module 16850 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16846 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
