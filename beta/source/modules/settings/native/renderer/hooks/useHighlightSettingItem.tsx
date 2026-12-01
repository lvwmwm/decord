// Module ID: 16205
// Function ID: 16206
// Name: useHighlightSettingItem
// Dependencies: [16201, 2]
// Exports: useHighlightSettingItem

// Module 16205 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16201 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
