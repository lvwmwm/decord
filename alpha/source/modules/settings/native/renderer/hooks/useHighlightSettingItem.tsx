// Module ID: 17319
// Function ID: 17320
// Name: useHighlightSettingItem
// Dependencies: [17315, 2]
// Exports: useHighlightSettingItem

// Module 17319 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17315 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
