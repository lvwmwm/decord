// Module ID: 17067
// Function ID: 17068
// Name: useHighlightSettingItem
// Dependencies: [17063, 2]
// Exports: useHighlightSettingItem

// Module 17067 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17063 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
