// Module ID: 17435
// Function ID: 17436
// Name: SubscriptionPurchasesRow
// Dependencies: [19, 8519, 21, 17336, 17415, 17340, 7879, 1114, 2935, 5925, 5851, 5598, 2]
// Exports: default, useShowSubscriptionPurchasesRow

// Module 17435 (SubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1114 */;
import _modDef2935 from "module_2935" /* 2935 */;
import UserUtilsDefault from "UserUtils" /* 5598 */;
import AlertModal from "AlertModal" /* 5851 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8519 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17336 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17340 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

let closure_3 = FamilyCenterConstants.SHOW_SUBSCRIPTION_CONSENT_CONFIRMATION;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/parent_tools/native/SubscriptionPurchasesRow.tsx");

export default function SubscriptionPurchasesRow(teenId) {
  let closure_1;
  let intl2;
  teenId = teenId.teenId;
  let tmp = teenId;
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(17336).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  let obj = teenId(17415);
  importDefault = obj.useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    const TableSwitchRow = tmp(7879).TableSwitchRow;
    let intl = tmp(1114).intl;
    let obj3 = { variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef2935["v4z/im"]) };
    const Text = tmp(5925).Text;
    intl2 = tmp(1114).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2935.bUeYRf)} subLabel={null} value={controlledSetting} onValueChange={function handleChange(addFlagResult) {
      let format;
      let intl;
      let intl3;
      let intl4;
      let jnSZTM;
      let obj3;
      const tmp = closure_3;
      if (tmp) {
        if (addFlagResult) {
          const obj = {
            key: "FamilyCenterAllowSubscriptions",
            title: intl.string(_modDef2935.fBqerK),
            content: format(jnSZTM, obj3),
            confirmText: intl3.string(_modDef2935.SjzvrV),
            cancelText: intl4.string(_modDef2935["DEz1/V"]),
            variant: "primary",
            onConfirm() {
                  const showToastIfSaveFails = teenId(dependencyMap[5]).showToastIfSaveFails;
                  teenId(dependencyMap[5]);
                  const ParentalControlledSubscriptionPurchasesAllowed = teenId(dependencyMap[3]).ParentalControlledSubscriptionPurchasesAllowed;
                  showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(closure_1_0, true));
                }
          };
          const showConfirmModal = AlertModal.showConfirmModal;
          AlertModal;
          intl = intl5.intl;
          const intl2 = intl5.intl;
          format = intl2.format;
          jnSZTM = _modDef2935.jnSZTM;
          const obj2 = UserUtilsDefault;
          let str = obj2.getName(closure_1);
          if (str == null) {
            str = "";
          }
          obj3 = { teenName: str };
          intl3 = tmp4(1114).intl;
          intl4 = tmp4(1114).intl;
          showConfirmModal(obj);
        }
      }
      let showToastIfSaveFails = FamilyCenterSaveErrorUtils.showToastIfSaveFails;
      FamilyCenterSaveErrorUtils;
      let ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
      showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(teenId, addFlagResult));
    }} />;
  }
  return tmp4;
};
export function useShowSubscriptionPurchasesRow(id1) {
  const ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
  return null != ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(id1);
}
