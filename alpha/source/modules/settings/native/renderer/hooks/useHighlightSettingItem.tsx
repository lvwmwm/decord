// Module ID: 16847
// Function ID: 16848
// Name: useHighlightSettingItem
// Dependencies: [16843, 2]
// Exports: useHighlightSettingItem

// Module 16847 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16843 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
