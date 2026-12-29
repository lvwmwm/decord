// Module ID: 5671
// Function ID: 5672
// Name: flatRest
// Dependencies: [5672, 5682]

// Module 5671 (flatRest)
import flatRest from "flatRest" /* 5672 */;
import basePick from "basePick" /* 5682 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
