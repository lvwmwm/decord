// Module ID: 17903
// Function ID: 17904
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5300, 8558, 504, 16688, 12146, 1114, 3426, 2]
// Exports: onValueChange, useValue

// Module 17903 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3426 from "module_3426" /* 3426 */;
import SettingsConstants from "SettingsConstants" /* 8558 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16688 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import SettingBuilders from "SettingBuilders" /* 12146 */;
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
    return intl.string(_modDef3426["2gFUEw"]);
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
