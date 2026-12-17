// Module ID: 5594
// Function ID: 5595
// Name: flatRest
// Dependencies: [5595, 5605]

// Module 5594 (flatRest)
import flatRest from "flatRest" /* 5595 */;
import basePick from "basePick" /* 5605 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
