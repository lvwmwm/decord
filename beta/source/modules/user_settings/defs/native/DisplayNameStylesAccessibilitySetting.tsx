// Module ID: 17094
// Function ID: 17095
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5102, 9613, 504, 15906, 12029, 1112, 3323, 2]
// Exports: onValueChange, useValue

// Module 17094 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1112 */;
import _modDef3323 from "module_3323" /* 3323 */;
import SettingsConstants from "SettingsConstants" /* 9613 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 15906 */;
import AccessibilityStore from "AccessibilityStore" /* 5102 */;
import SettingBuilders from "SettingBuilders" /* 12029 */;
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
    return intl.string(_modDef3323["2gFUEw"]);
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
