// Module ID: 16704
// Function ID: 16705
// Name: useHighlightSettingItem
// Dependencies: [16700, 2]
// Exports: useHighlightSettingItem

// Module 16704 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16700 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
