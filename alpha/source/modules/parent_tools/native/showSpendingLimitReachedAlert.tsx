// Module ID: 10495
// Function ID: 10496
// Name: showSpendingLimitReachedAlert
// Dependencies: [6076, 6078, 8513, 5831, 1114, 10496, 8564, 6113, 2933, 2]
// Exports: isSpendingLimitError, showSpendingLimitReachedAlert

// Module 10495 (showSpendingLimitReachedAlert)
import _modDef2933 from "module_2933" /* 2933 */;
import actions_AlertActionCreatorsDefault from "actions/AlertActionCreators" /* 5831 */;
import V6OrEarlierAPIError from "V6OrEarlierAPIError" /* 6076 */;
import LayerActionCreators from "LayerActionCreators" /* 8564 */;
import openLinkedUsersChannelDefault from "openLinkedUsersChannel" /* 10496 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/native/showSpendingLimitReachedAlert.tsx");

export function isSpendingLimitError(billingError) {
  let tmp3 = billingError instanceof V6OrEarlierAPIError.BillingError;
  if (tmp3) {
    tmp3 = billingError.code === tmp(6078).ErrorCodes.BILLING_SPENDING_LIMIT_REACHED || billingError.code === tmp(6078).ErrorCodes.BILLING_SPENDING_LIMIT_WILL_EXCEED;
    const tmp4 = billingError.code === tmp(6078).ErrorCodes.BILLING_SPENDING_LIMIT_REACHED || billingError.code === tmp(6078).ErrorCodes.BILLING_SPENDING_LIMIT_WILL_EXCEED;
  }
  return tmp3;
}
export function showSpendingLimitReachedAlert() {
  let activeLinkUserIds;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let obj4;
  let tmp = activeLinkUserIds;
  let obj = activeLinkUserIds(8513);
  activeLinkUserIds = obj.getActiveLinkUserIds();
  const obj2 = { title: intl.string(activeLinkUserIds(1114).t.QJKKrT), body: intl2.string(activeLinkUserIds(1114).t["73Islf"]), isDismissable: true };
  const show = actions_AlertActionCreatorsDefault.show;
  actions_AlertActionCreatorsDefault;
  intl = activeLinkUserIds(1114).intl;
  intl2 = activeLinkUserIds(1114).intl;
  if (activeLinkUserIds.length > 0) {
    const obj3 = {
      confirmText: intl3.string(tmp(1114).t.GF9RCX),
      onConfirm() {
          let length;
          const tmp = openLinkedUsersChannelDefault;
          return tmp(activeLinkUserIds, LayerActionCreators.popLayer, () => {
            const presentFailedToast = activeLinkUserIds(dependencyMap[7]).presentFailedToast;
            activeLinkUserIds(dependencyMap[7]);
            const intl = activeLinkUserIds(dependencyMap[4]).intl;
            const obj = { count: length.length };
            return presentFailedToast(intl.formatToPlainString(_modDef2933.D1BwNC, obj));
          });
        },
      cancelText: intl4.string(tmp(1114).t.L5eIZ2)
    };
    intl3 = tmp(1114).intl;
    intl4 = tmp(1114).intl;
    obj4 = obj3;
  } else {
    obj4 = {};
  }
  const merged = Object.assign(obj4);
  show(obj2);
}
