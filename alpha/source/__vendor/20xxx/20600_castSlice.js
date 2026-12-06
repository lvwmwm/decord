// Module ID: 20600
// Function ID: 20601
// Name: castSlice
// Dependencies: [11043]

// Module 20600 (castSlice)
import baseSlice from "baseSlice" /* 11043 */;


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
