// Module ID: 16988
// Function ID: 16989
// Name: SubscriptionPurchasesRow
// Dependencies: [19, 21, 16885, 16966, 16889, 7712, 1113, 2881, 5762, 5688, 5299, 2]
// Exports: default, useShowSubscriptionPurchasesRow

// Module 16988 (SubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import intl5 from "intl" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import UserUtilsDefault from "UserUtils" /* 5299 */;
import ParentalControlledUserSettings from "ParentalControlledUserSettings" /* 16885 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let importDefault;

let tmp;
const AlertModal = tmp(5688);
const FamilyCenterSaveErrorUtils = tmp(16889);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/parent_tools/native/SubscriptionPurchasesRow.tsx");

export default function SubscriptionPurchasesRow(teenId) {
  let closure_1;
  let intl2;
  teenId = teenId.teenId;
  let tmp = teenId;
  let ParentalControlledSubscriptionPurchasesAllowed = teenId(16885).ParentalControlledSubscriptionPurchasesAllowed;
  const controlledSetting = ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(teenId);
  let obj = teenId(16966);
  importDefault = obj.useSelectedTeenUser();
  let tmp4 = null;
  if (null != controlledSetting) {
    const TableSwitchRow = tmp(7712).TableSwitchRow;
    let intl = tmp(1113).intl;
    let obj3 = { variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef2881["v4z/im"]) };
    const Text = tmp(5762).Text;
    intl2 = tmp(1113).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2881.bUeYRf)} subLabel={null} value={controlledSetting} onValueChange={function handleChange(arg0) {
      let format;
      let intl;
      let intl3;
      let intl4;
      let jnSZTM;
      let obj3;
      const tmp3 = arg0;
      if (tmp3) {
        const obj = {
          key: "FamilyCenterAllowSubscriptions",
          title: intl.string(_modDef2881.fBqerK),
          content: format(jnSZTM, obj3),
          confirmText: intl3.string(_modDef2881.SjzvrV),
          cancelText: intl4.string(_modDef2881["DEz1/V"]),
          variant: "primary",
          onConfirm() {
              const showToastIfSaveFails = teenId(dependencyMap[4]).showToastIfSaveFails;
              teenId(dependencyMap[4]);
              const ParentalControlledSubscriptionPurchasesAllowed = teenId(dependencyMap[2]).ParentalControlledSubscriptionPurchasesAllowed;
              showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(closure_1_0, true));
            }
        };
        const showConfirmModal = AlertModal.showConfirmModal;
        AlertModal;
        intl = intl5.intl;
        const intl2 = intl5.intl;
        format = intl2.format;
        jnSZTM = _modDef2881.jnSZTM;
        const obj2 = UserUtilsDefault;
        let str = obj2.getName(closure_1);
        if (str == null) {
          str = "";
        }
        obj3 = { teenName: str };
        intl3 = intl5.intl;
        intl4 = intl5.intl;
        showConfirmModal(obj);
      } else {
        let showToastIfSaveFails = FamilyCenterSaveErrorUtils.showToastIfSaveFails;
        FamilyCenterSaveErrorUtils;
        let ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
        showToastIfSaveFails(ParentalControlledSubscriptionPurchasesAllowed.updateControlledSetting(teenId, false));
      }
    }} />;
  }
  return tmp4;
};
export function useShowSubscriptionPurchasesRow(id1) {
  const ParentalControlledSubscriptionPurchasesAllowed = ParentalControlledUserSettings.ParentalControlledSubscriptionPurchasesAllowed;
  return null != ParentalControlledSubscriptionPurchasesAllowed.useControlledSetting(id1);
}
