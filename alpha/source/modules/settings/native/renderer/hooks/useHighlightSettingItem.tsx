// Module ID: 16492
// Function ID: 16493
// Name: useHighlightSettingItem
// Dependencies: [16488, 2]
// Exports: useHighlightSettingItem

// Module 16492 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16488 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
