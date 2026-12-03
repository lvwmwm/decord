// Module ID: 17261
// Function ID: 17262
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5155, 8379, 504, 16050, 11619, 1112, 3384, 2]
// Exports: onValueChange, useValue

// Module 17261 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1112 */;
import _modDef3384 from "module_3384" /* 3384 */;
import SettingsConstants from "SettingsConstants" /* 8379 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16050 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import SettingBuilders from "SettingBuilders" /* 11619 */;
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
    return intl.string(_modDef3384["2gFUEw"]);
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
