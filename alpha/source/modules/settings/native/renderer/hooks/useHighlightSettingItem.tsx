// Module ID: 16564
// Function ID: 16565
// Name: useHighlightSettingItem
// Dependencies: [16560, 2]
// Exports: useHighlightSettingItem

// Module 16564 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16560 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
