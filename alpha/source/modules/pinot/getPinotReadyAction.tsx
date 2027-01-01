// Module ID: 16364
// Function ID: 16365
// Name: getPinotReadyAction
// Dependencies: [12465, 2]
// Exports: getPinotReadyAction

// Module 16364 (getPinotReadyAction)
import PinotMemberSettingStore from "PinotMemberSettingStore" /* 12465 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/pinot/getPinotReadyAction.tsx");

export function getPinotReadyAction(swp_message_promotion_locked) {
  let prop;
  let flag = swp_message_promotion_locked.swp_message_promotion_locked;
  if (flag == null) {
    flag = true;
  }
  const obj = { type: "PINOT_MEMBER_SETTING_STATE", locked: flag, defaultOptedOut: prop };
  prop = swp_message_promotion_locked.swp_message_promotion_default_opted_out;
  if (prop == null) {
    prop = null;
  }
  return obj;
}
