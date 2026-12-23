// Module ID: 5668
// Function ID: 5669
// Name: flatRest
// Dependencies: [5669, 5679]

// Module 5668 (flatRest)
import flatRest from "flatRest" /* 5669 */;
import basePick from "basePick" /* 5679 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
