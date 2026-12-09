// Module ID: 20633
// Function ID: 20634
// Name: createCompounder
// Dependencies: [20634, 20641]

// Module 20633 (createCompounder)
import createCompounder from "createCompounder" /* 20634 */;
import capitalize from "capitalize" /* 20641 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
