// Module ID: 16886
// Function ID: 16887
// Name: useHighlightSettingItem
// Dependencies: [16882, 2]
// Exports: useHighlightSettingItem

// Module 16886 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16882 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
