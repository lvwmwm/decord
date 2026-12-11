// Module ID: 17555
// Function ID: 17556
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5243, 8480, 504, 16346, 11869, 1113, 3375, 2]
// Exports: onValueChange, useValue

// Module 17555 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import _modDef3375 from "module_3375" /* 3375 */;
import SettingsConstants from "SettingsConstants" /* 8480 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16346 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import SettingBuilders from "SettingBuilders" /* 11869 */;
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
    return intl.string(_modDef3375["2gFUEw"]);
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
