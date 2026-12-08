// Module ID: 17467
// Function ID: 17468
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5190, 8424, 504, 16259, 11785, 1113, 3368, 2]
// Exports: onValueChange, useValue

// Module 17467 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import _modDef3368 from "module_3368" /* 3368 */;
import SettingsConstants from "SettingsConstants" /* 8424 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16259 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import SettingBuilders from "SettingBuilders" /* 11785 */;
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
    return intl.string(_modDef3368["2gFUEw"]);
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
