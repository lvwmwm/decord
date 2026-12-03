// Module ID: 5434
// Function ID: 5435
// Name: flatRest
// Dependencies: [5435, 5445]

// Module 5434 (flatRest)
import flatRest from "flatRest" /* 5435 */;
import basePick from "basePick" /* 5445 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
