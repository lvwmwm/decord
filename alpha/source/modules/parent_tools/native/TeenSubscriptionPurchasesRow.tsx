// Module ID: 16955
// Function ID: 16956
// Name: TeenSubscriptionPurchasesRow
// Dependencies: [19, 8341, 21, 504, 7711, 1113, 2881, 2]
// Exports: default, useShowTeenSubscriptionPurchasesRow

// Module 16955 (TeenSubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import _modDef2881 from "module_2881" /* 2881 */;
import react from "react" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8341 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/parent_tools/native/TeenSubscriptionPurchasesRow.tsx");

export default function TeenSubscriptionPurchasesRow() {
  let subscriptionPurchasesAllowed;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed());
  let tmp4 = null;
  if (null != stateFromStores) {
    const TableSwitchRow = tmp(7711).TableSwitchRow;
    const intl = tmp(1113).intl;
    const intl2 = tmp(1113).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2881.bUeYRf)} subLabel={intl2.string(_modDef2881["v4z/im"])} value={stateFromStores} disabled onValueChange={function onValueChange() {

    }} />;
  }
  return tmp4;
};
export function useShowTeenSubscriptionPurchasesRow() {
  let subscriptionPurchasesAllowed;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => null != subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed());
}
