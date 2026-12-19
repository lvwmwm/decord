// Module ID: 5571
// Function ID: 5572
// Name: flatRest
// Dependencies: [5572, 5582]

// Module 5571 (flatRest)
import flatRest from "flatRest" /* 5572 */;
import basePick from "basePick" /* 5582 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
