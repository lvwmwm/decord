// Module ID: 17008
// Function ID: 17009
// Name: useHighlightSettingItem
// Dependencies: [17004, 2]
// Exports: useHighlightSettingItem

// Module 17008 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17004 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
