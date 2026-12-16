// Module ID: 5468
// Function ID: 5469
// Name: flatRest
// Dependencies: [5469, 5479]

// Module 5468 (flatRest)
import flatRest from "flatRest" /* 5469 */;
import basePick from "basePick" /* 5479 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
