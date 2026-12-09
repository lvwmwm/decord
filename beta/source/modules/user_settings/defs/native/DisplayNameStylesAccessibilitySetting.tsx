// Module ID: 17452
// Function ID: 17453
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5187, 8417, 504, 16245, 11776, 1113, 3366, 2]
// Exports: onValueChange, useValue

// Module 17452 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import _modDef3366 from "module_3366" /* 3366 */;
import SettingsConstants from "SettingsConstants" /* 8417 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16245 */;
import AccessibilityStore from "AccessibilityStore" /* 5187 */;
import SettingBuilders from "SettingBuilders" /* 11776 */;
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
    return intl.string(_modDef3366["2gFUEw"]);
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
