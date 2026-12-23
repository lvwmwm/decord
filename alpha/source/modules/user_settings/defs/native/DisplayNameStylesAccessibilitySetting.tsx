// Module ID: 18026
// Function ID: 18027
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5397, 8656, 504, 16819, 12305, 1114, 3489, 2]
// Exports: onValueChange, useValue

// Module 18026 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3489 from "module_3489" /* 3489 */;
import SettingsConstants from "SettingsConstants" /* 8656 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16819 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import SettingBuilders from "SettingBuilders" /* 12305 */;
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
    return intl.string(_modDef3489["2gFUEw"]);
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
