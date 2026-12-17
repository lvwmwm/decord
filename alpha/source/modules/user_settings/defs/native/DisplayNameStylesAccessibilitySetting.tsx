// Module ID: 17728
// Function ID: 17729
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5316, 8571, 504, 16508, 11972, 1114, 3448, 2]
// Exports: onValueChange, useValue

// Module 17728 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3448 from "module_3448" /* 3448 */;
import SettingsConstants from "SettingsConstants" /* 8571 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16508 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;
import SettingBuilders from "SettingBuilders" /* 11972 */;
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
    return intl.string(_modDef3448["2gFUEw"]);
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
