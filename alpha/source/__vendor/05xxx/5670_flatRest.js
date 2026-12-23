// Module ID: 5670
// Function ID: 5671
// Name: flatRest
// Dependencies: [5671, 5681]

// Module 5670 (flatRest)
import flatRest from "flatRest" /* 5671 */;
import basePick from "basePick" /* 5681 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
