// Module ID: 5483
// Function ID: 5484
// Name: flatRest
// Dependencies: [5484, 5494]

// Module 5483 (flatRest)
import flatRest from "flatRest" /* 5484 */;
import basePick from "basePick" /* 5494 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
