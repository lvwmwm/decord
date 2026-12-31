// Module ID: 18143
// Function ID: 18144
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5399, 8658, 504, 16975, 12528, 1114, 3491, 2]
// Exports: onValueChange, useValue

// Module 18143 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3491 from "module_3491" /* 3491 */;
import SettingsConstants from "SettingsConstants" /* 8658 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16975 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import SettingBuilders from "SettingBuilders" /* 12528 */;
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
    return intl.string(_modDef3491["2gFUEw"]);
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
