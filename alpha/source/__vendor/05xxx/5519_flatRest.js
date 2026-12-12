// Module ID: 5519
// Function ID: 5520
// Name: flatRest
// Dependencies: [5520, 5530]

// Module 5519 (flatRest)
import flatRest from "flatRest" /* 5520 */;
import basePick from "basePick" /* 5530 */;


export default flatRest((arg0, arg1) => {
  let obj;
  if (null == arg0) {
    obj = {};
  } else {
    obj = basePick(arg0, arg1);
  }
  return obj;
});
