// Module ID: 17081
// Function ID: 17082
// Name: TeenSubscriptionPurchasesRow
// Dependencies: [19, 8419, 21, 504, 7782, 1114, 2889, 5831, 2]
// Exports: default, useShowTeenSubscriptionPurchasesRow

// Module 17081 (TeenSubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import _modDef2889 from "module_2889" /* 2889 */;
import react from "react" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8419 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/parent_tools/native/TeenSubscriptionPurchasesRow.tsx");

export default function TeenSubscriptionPurchasesRow() {
  let intl2;
  let subscriptionPurchasesAllowed;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => subscriptionPurchasesAllowed.getSubscriptionPurchasesAllowed());
  let tmp4 = null;
  if (null != stateFromStores) {
    const TableSwitchRow = tmp(7782).TableSwitchRow;
    const intl = tmp(1114).intl;
    ({ variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef2889["v4z/im"]) });
    const Text = tmp(5831).Text;
    intl2 = tmp(1114).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2889.bUeYRf)} subLabel={null} value={stateFromStores} disabled onValueChange={function onValueChange() {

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
