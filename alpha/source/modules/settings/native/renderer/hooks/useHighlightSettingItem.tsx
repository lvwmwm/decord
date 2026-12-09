// Module ID: 16661
// Function ID: 16662
// Name: useHighlightSettingItem
// Dependencies: [16657, 2]
// Exports: useHighlightSettingItem

// Module 16661 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16657 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
