// Module ID: 17433
// Function ID: 17434
// Name: TeenSubscriptionPurchasesRow
// Dependencies: [19, 8518, 21, 504, 7879, 1114, 2935, 5925, 2]
// Exports: default, useShowTeenSubscriptionPurchasesRow

// Module 17433 (TeenSubscriptionPurchasesRow)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import _modDef2935 from "module_2935" /* 2935 */;
import react from "react" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8518 */;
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
    const TableSwitchRow = tmp(7879).TableSwitchRow;
    const intl = tmp(1114).intl;
    ({ variant: "body-xs/medium", color: "text-muted", children: intl2.string(_modDef2935["v4z/im"]) });
    const Text = tmp(5925).Text;
    intl2 = tmp(1114).intl;
    tmp4 = <TableSwitchRow label={intl.string(_modDef2935.bUeYRf)} subLabel={null} value={stateFromStores} disabled onValueChange={function onValueChange() {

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
