// Module ID: 17202
// Function ID: 17203
// Name: useHighlightSettingItem
// Dependencies: [17198, 2]
// Exports: useHighlightSettingItem

// Module 17202 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17198 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
