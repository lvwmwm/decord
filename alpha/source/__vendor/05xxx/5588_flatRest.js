// Module ID: 5588
// Function ID: 5589
// Name: flatRest
// Dependencies: [5589, 5599]

// Module 5588 (flatRest)
import flatRest from "flatRest" /* 5589 */;
import basePick from "basePick" /* 5599 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
