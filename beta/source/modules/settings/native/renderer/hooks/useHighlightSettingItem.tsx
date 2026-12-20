// Module ID: 16757
// Function ID: 16758
// Name: useHighlightSettingItem
// Dependencies: [16753, 2]
// Exports: useHighlightSettingItem

// Module 16757 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16753 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
