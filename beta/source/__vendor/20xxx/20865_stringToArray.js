// Module ID: 20865
// Function ID: 20866
// Name: stringToArray
// Dependencies: [20864, 20866, 20867]

// Module 20865 (stringToArray)
import hasUnicode from "hasUnicode" /* 20864 */;


export default function stringToArray(arg0) {
  let tmp3;
  if (hasUnicode(arg0)) {
    tmp3 = tmp(20866)(arg0);
  } else {
    tmp3 = tmp(20867)(arg0);
  }
  return tmp3;
};
