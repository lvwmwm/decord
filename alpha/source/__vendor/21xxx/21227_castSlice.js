// Module ID: 21227
// Function ID: 21228
// Name: castSlice
// Dependencies: [11614]

// Module 21227 (castSlice)
import baseSlice from "baseSlice" /* 11614 */;


export default function castSlice(arg0, arg1, arg2) {
  let tmp3;
  let tmp = arg2;
  if (undefined === arg2) {
    tmp = length;
  }
  const tmp2 = arg1;
  if (tmp2) {
    tmp3 = baseSlice(arg0, arg1, tmp);
  } else {
    tmp3 = arg0;
  }
  return tmp3;
};
