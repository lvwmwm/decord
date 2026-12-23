// Module ID: 17187
// Function ID: 17188
// Name: useHighlightSettingItem
// Dependencies: [17183, 2]
// Exports: useHighlightSettingItem

// Module 17187 (useHighlightSettingItem)
import UserSettingSearchStore from "UserSettingSearchStore" /* 17183 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/settings/native/renderer/hooks/useHighlightSettingItem.tsx");

export function useHighlightSettingItem(setting) {
  let closure_0 = setting;
  return UserSettingSearchStore.useState((selected) => selected.selected === closure_0);
}
