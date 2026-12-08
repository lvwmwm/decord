// Module ID: 5469
// Function ID: 5470
// Name: flatRest
// Dependencies: [5470, 5480]

// Module 5469 (flatRest)
import flatRest from "flatRest" /* 5470 */;
import basePick from "basePick" /* 5480 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
