// Module ID: 18428
// Function ID: 18429
// Name: differenceInMonths
// Dependencies: [18376, 18416, 18406, 18377, 18429]
// Exports: default

// Module 18428 (differenceInMonths)
import toDate_mod from "toDate" /* 18376 */;
import differenceInCalendarMonths_mod from "differenceInCalendarMonths" /* 18416 */;
import compareAsc_mod from "compareAsc" /* 18406 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;
import isLastDayOfMonth_mod from "isLastDayOfMonth" /* 18429 */;

let tmp11;
let tmp3;
let tmp5;
let tmp7;
let tmp9;
let toDate = toDate_mod;
if (!toDate) {
  let obj = { default: toDate };
  tmp3 = obj;
} else {
  tmp3 = toDate;
}
toDate = tmp3;
let differenceInCalendarMonths = differenceInCalendarMonths_mod;
if (!differenceInCalendarMonths) {
  tmp5 = { default: differenceInCalendarMonths };
  const obj2 = { default: differenceInCalendarMonths };
} else {
  tmp5 = differenceInCalendarMonths;
}
differenceInCalendarMonths = tmp5;
let compareAsc = compareAsc_mod;
if (!compareAsc) {
  tmp7 = { default: compareAsc };
  const obj3 = { default: compareAsc };
} else {
  tmp7 = compareAsc;
}
compareAsc = tmp7;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp9 = { default: requiredArgs };
  const obj4 = { default: requiredArgs };
} else {
  tmp9 = requiredArgs;
}
requiredArgs = tmp9;
let isLastDayOfMonth = isLastDayOfMonth_mod;
if (!isLastDayOfMonth) {
  tmp11 = { default: isLastDayOfMonth };
  const obj5 = { default: isLastDayOfMonth };
} else {
  tmp11 = isLastDayOfMonth;
}
isLastDayOfMonth = tmp11;

export default function differenceInMonths(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = toDate.default(arg0);
  const defaultResult2 = toDate.default(arg1);
  const defaultResult3 = compareAsc.default(defaultResult1, defaultResult2);
  const absolute = Math.abs(differenceInCalendarMonths.default(defaultResult1, defaultResult2));
  let num = 0;
  const obj = toDate;
  if (absolute >= 1) {
    const tmp5 = 1 === defaultResult1.getMonth() && defaultResult1.getDate() > 27;
    if (tmp5) {
      defaultResult1.setDate(30);
    }
    defaultResult1.setMonth(defaultResult1.getMonth() - defaultResult3 * absolute);
    let flag = compareAsc.default(defaultResult1, defaultResult2) === -defaultResult3;
    const defaultResult4 = compareAsc.default(defaultResult1, defaultResult2);
    const tmp9 = -defaultResult3;
    const tmp11 = isLastDayOfMonth.default(obj.default(arg0)) && 1 === absolute && 1 === compareAsc.default(arg0, defaultResult2);
    if (tmp11) {
      flag = false;
    }
    const _Number = Number;
    num = defaultResult3 * (absolute - Number(flag));
  }
  let num4 = 0;
  if (0 !== num) {
    num4 = num;
  }
  return num4;
};
