// Module ID: 5498
// Function ID: 5499
// Name: flatRest
// Dependencies: [5499, 5509]

// Module 5498 (flatRest)
import flatRest from "flatRest" /* 5499 */;
import basePick from "basePick" /* 5509 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
