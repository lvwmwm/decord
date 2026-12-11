// Module ID: 5517
// Function ID: 5518
// Name: flatRest
// Dependencies: [5518, 5528]

// Module 5517 (flatRest)
import flatRest from "flatRest" /* 5518 */;
import basePick from "basePick" /* 5528 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
