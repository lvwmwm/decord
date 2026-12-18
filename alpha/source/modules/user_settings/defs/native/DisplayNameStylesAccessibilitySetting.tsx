// Module ID: 17846
// Function ID: 17847
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5328, 8586, 504, 16631, 11993, 1114, 3456, 2]
// Exports: onValueChange, useValue

// Module 17846 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3456 from "module_3456" /* 3456 */;
import SettingsConstants from "SettingsConstants" /* 8586 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16631 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import SettingBuilders from "SettingBuilders" /* 11993 */;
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
    return intl.string(_modDef3456["2gFUEw"]);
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
