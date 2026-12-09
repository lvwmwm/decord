// Module ID: 17489
// Function ID: 17490
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5205, 8439, 504, 16286, 11818, 1113, 3369, 2]
// Exports: onValueChange, useValue

// Module 17489 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import _modDef3369 from "module_3369" /* 3369 */;
import SettingsConstants from "SettingsConstants" /* 8439 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16286 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import SettingBuilders from "SettingBuilders" /* 11818 */;
import size from "module_2" /* 2 */;

function useValue() {
  const items = [AccessibilityStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => AccessibilityStore.displayNameStylesEnabled);
}
function onValueChange(enabled) {
  const obj = AccessibilityActionCreators;
  const result = obj.setDisplayNameStylesEnabled(enabled);
}
const MobileUserSettings = SettingsConstants.MobileUserSettings;
let obj = {
  useTitle() {
    const intl = intl2.intl;
    return intl.string(_modDef3369["2gFUEw"]);
  },
  parent: MobileUserSettings.ACCESSIBILITY,
  useValue,
  onValueChange
};
const toggle = SettingBuilders.createToggle(obj);
let result = size.fileFinishedImporting("modules/user_settings/defs/native/DisplayNameStylesAccessibilitySetting.tsx");

export default toggle;
export { useValue };
export { onValueChange };
