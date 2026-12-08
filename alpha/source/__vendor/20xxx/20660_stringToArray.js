// Module ID: 20660
// Function ID: 20661
// Name: stringToArray
// Dependencies: [20659, 20661, 20662]

// Module 20660 (stringToArray)
import hasUnicode from "hasUnicode" /* 20659 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20661)(arg0);
  } else {
    tmp3 = tmp(20662)(arg0);
  }
  return tmp3;
};
