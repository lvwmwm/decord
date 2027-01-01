// Module ID: 17354
// Function ID: 17355
// Name: useHighlightSettingItem
// Dependencies: [17350, 2]
// Exports: useHighlightSettingItem

// Module 17354 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17350 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
