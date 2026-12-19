// Module ID: 17297
// Function ID: 17298
// Name: SubscriptionPurchasesRow
// Dependencies: [19, 8417, 21, 17198, 17277, 17202, 7779, 1114, 2870, 5827, 5753, 5499, 2]
// Exports: default, useShowSubscriptionPurchasesRow

// Module 17297 (SubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1114 */;
import _modDef2870 from "module_2870" /* 2870 */;
import UserUtilsDefault from "UserUtils" /* 5499 */;
import AlertModal from "AlertModal" /* 5753 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8417 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 17198 */;
import FamilyCenterSaveErrorUtils from "FamilyCenterSaveErrorUtils" /* 17202 */;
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
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(17198).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  let obj = teenId(17277);
  importDefault = obj.useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    const TableSwitchRow = tmp(7779).TableSwitchRow;
    let intl = tmp(1114).intl;
    let obj3 = { variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef2870["v4z/im"]) };
    const Text = tmp(5827).Text;
    intl2 = tmp(1114).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2870.bUeYRf)} subLabel={null} value={controlledSetting} onValueChange={function handleChange(addFlagResult) {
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
            title: intl.string(_modDef2870.fBqerK),
            content: format(jnSZTM, obj3),
            confirmText: intl3.string(_modDef2870.SjzvrV),
            cancelText: intl4.string(_modDef2870["DEz1/V"]),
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
          jnSZTM = _modDef2870.jnSZTM;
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
