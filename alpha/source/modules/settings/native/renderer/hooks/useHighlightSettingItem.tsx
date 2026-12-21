// Module ID: 17072
// Function ID: 17073
// Name: useHighlightSettingItem
// Dependencies: [17068, 2]
// Exports: useHighlightSettingItem

// Module 17072 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17068 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
