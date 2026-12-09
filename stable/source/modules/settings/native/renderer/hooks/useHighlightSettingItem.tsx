// Module ID: 16262
// Function ID: 16263
// Name: useHighlightSettingItem
// Dependencies: [16258, 2]
// Exports: useHighlightSettingItem

// Module 16262 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16258 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
