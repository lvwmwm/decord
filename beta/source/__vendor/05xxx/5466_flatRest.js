// Module ID: 5466
// Function ID: 5467
// Name: flatRest
// Dependencies: [5467, 5477]

// Module 5466 (flatRest)
import flatRest from "flatRest" /* 5467 */;
import basePick from "basePick" /* 5477 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
