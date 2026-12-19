// Module ID: 17064
// Function ID: 17065
// Name: useHighlightSettingItem
// Dependencies: [17060, 2]
// Exports: useHighlightSettingItem

// Module 17064 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17060 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
