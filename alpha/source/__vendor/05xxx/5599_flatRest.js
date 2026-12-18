// Module ID: 5599
// Function ID: 5600
// Name: flatRest
// Dependencies: [5600, 5610]

// Module 5599 (flatRest)
import flatRest from "flatRest" /* 5600 */;
import basePick from "basePick" /* 5610 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
