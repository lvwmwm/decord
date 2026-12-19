// Module ID: 14269
// Function ID: 14270
// Name: useTimeUntilNextBadge
// Dependencies: [19, 2177, 14270, 14267, 2]
// Exports: computeDaysUntilNextBadgeDate, useTimeUntilNextBadge

// Module 14269 (useTimeUntilNextBadge)
import react from "react" /* 19 */;
import _modDef2177 from "module_2177" /* 2177 */;
import size from "module_2" /* 2 */;

const useMemo = react.useMemo;
const result = size.fileFinishedImporting("modules/premium/tiered_tenure_badging/hooks/useTimeUntilNextBadge.tsx");

export function computeDaysUntilNextBadgeDate(arg0, arg1) {
  const obj = _modDef2177(arg0);
  const addResult = obj.add(arg1, "months");
  const addResult1 = addResult.add(1, "day");
  return max(0, addResult1.diff(_modDef2177(), "days"));
}
export function useTimeUntilNextBadge() {
  let nextTenureBadge;
  let obj = nextTenureBadge(14270);
  nextTenureBadge = obj.useNextTenureBadge();
  let obj2 = nextTenureBadge(14267);
  const premiumSince = obj2.usePremiumSince();
  const items = [nextTenureBadge, premiumSince];
  return useMemo(() => {
    let addResult1;
    let addResult3;
    let max;
    if (null != nextTenureBadge) {
      if (null != premiumSince) {
        const tenureReqNumMonths = tmp.tenureReqNumMonths;
        const obj = _modDef2177(premiumSince);
        const addResult = obj.add(tenureReqNumMonths, "months");
        const _Math = Math;
        const obj2 = { days: max(0, addResult3.diff(_modDef2177(), "days")), months: Math.max(0, Math.round(addResult1.diff(_modDef2177(), "months", true))) };
        max = Math.max;
        addResult1 = addResult.add(1, "day");
        const obj5 = _modDef2177(premiumSince);
        const addResult2 = obj5.add(tenureReqNumMonths, "months");
        const _Math2 = Math;
        const _Math3 = Math;
        addResult3 = addResult2.add(1, "day");
        return obj2;
      }
    }
    return null;
  }, items);
}
