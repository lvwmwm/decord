// Module ID: 17692
// Function ID: 17693
// Name: DisplayNameStylesAccessibilitySetting
// Dependencies: [5311, 8561, 504, 16469, 11962, 1114, 3445, 2]
// Exports: onValueChange, useValue

// Module 17692 (DisplayNameStylesAccessibilitySetting)
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import _modDef3445 from "module_3445" /* 3445 */;
import SettingsConstants from "SettingsConstants" /* 8561 */;
import AccessibilityActionCreators from "AccessibilityActionCreators" /* 16469 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import SettingBuilders from "SettingBuilders" /* 11962 */;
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
    return intl.string(_modDef3445["2gFUEw"]);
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
