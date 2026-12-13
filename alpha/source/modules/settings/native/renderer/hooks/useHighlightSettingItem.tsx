// Module ID: 16753
// Function ID: 16754
// Name: useHighlightSettingItem
// Dependencies: [16749, 2]
// Exports: useHighlightSettingItem

// Module 16753 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 16749 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
