// Module ID: 5916
// Function ID: 5917
// Name: flatRest
// Dependencies: [5917, 5927]

// Module 5916 (flatRest)
import flatRest from "flatRest" /* 5917 */;
import basePick from "basePick" /* 5927 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
