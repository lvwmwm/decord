// Module ID: 17189
// Function ID: 17190
// Name: useHighlightSettingItem
// Dependencies: [17185, 2]
// Exports: useHighlightSettingItem

// Module 17189 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17185 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
