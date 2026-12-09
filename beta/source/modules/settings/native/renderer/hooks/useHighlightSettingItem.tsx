// Module ID: 16612
// Function ID: 16613
// Name: useHighlightSettingItem
// Dependencies: [16608, 2]
// Exports: useHighlightSettingItem

// Module 16612 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16608 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
