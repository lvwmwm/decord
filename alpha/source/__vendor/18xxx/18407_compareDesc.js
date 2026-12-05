// Module ID: 18407
// Function ID: 18408
// Name: compareDesc
// Dependencies: [18376, 18377]
// Exports: default

// Module 18407 (compareDesc)
import toDate_mod from "toDate" /* 18376 */;
import requiredArgs_mod from "requiredArgs" /* 18377 */;

let tmp3;
let tmp5;
let toDate = toDate_mod;
if (!toDate) {
  tmp3 = { default: toDate };
  const obj = { default: toDate };
} else {
  tmp3 = toDate;
}
toDate = tmp3;
let requiredArgs = requiredArgs_mod;
if (!requiredArgs) {
  tmp5 = { default: requiredArgs };
  const obj2 = { default: requiredArgs };
} else {
  tmp5 = requiredArgs;
}
requiredArgs = tmp5;

export default function compareDesc(arg0, arg1) {
  requiredArgs.default(2, arguments);
  const defaultResult1 = toDate.default(arg0);
  const defaultResult2 = toDate.default(arg1);
  const time = defaultResult1.getTime();
  const diff = time - defaultResult2.getTime();
  let num = -1;
  if (diff <= 0) {
    let num2 = 1;
    if (diff >= 0) {
      num2 = diff;
    }
    num = num2;
  }
  return num;
};
