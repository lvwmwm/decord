// Module ID: 5521
// Function ID: 5522
// Name: flatRest
// Dependencies: [5522, 5532]

// Module 5521 (flatRest)
import flatRest from "flatRest" /* 5522 */;
import basePick from "basePick" /* 5532 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
