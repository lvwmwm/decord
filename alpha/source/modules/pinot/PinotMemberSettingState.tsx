// Module ID: 12114
// Function ID: 12115
// Name: PinotMemberSettingState
// Dependencies: [12115, 5131, 1229, 504, 2]
// Exports: usePinotMemberSettingState

// Module 12114 (PinotMemberSettingState)
import get_initialized from "get initialized" /* 504 */;
import wrappers from "wrappers" /* 1229 */;
import PinotMemberSettingStore from "PinotMemberSettingStore" /* 12115 */;
import UserSettingDefinitions from "UserSettingDefinitions" /* 5131 */;
import size from "module_2" /* 2 */;

const defineProtoSettingResult = UserSettingDefinitions.defineProtoSetting("privacy", "swpMessagePromotionOptedOut", (value) => {
  value = undefined;
  if (value != null) {
    value = value.value;
  }
  if (value == null) {
    value = null;
  }
  return value;
}, (value) => {
  let obj2;
  if (null != value) {
    const BoolValue = wrappers.BoolValue;
    const obj = { value };
    obj2 = BoolValue.create(obj);
  }
  return obj2;
});
let c3 = defineProtoSettingResult;
const result = size.fileFinishedImporting("modules/pinot/PinotMemberSettingState.tsx");

export const PinotMemberOptedOut = defineProtoSettingResult;
export function usePinotMemberSettingState() {
  let setting = defineProtoSettingResult.useSetting();
  let obj = get_initialized;
  const items = [PinotMemberSettingStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { locked: PinotMemberSettingStore.isLocked(), defaultOptedOut: PinotMemberSettingStore.defaultsToOptedOut() };
    return obj;
  });
  let locked = stateFromStoresObject.locked;
  const obj2 = { locked, optedOut: locked };
  if (!locked) {
    if (setting == null) {
      setting = tmp3;
    }
    locked = setting;
  }
  return obj2;
}
