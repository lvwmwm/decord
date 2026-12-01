// Module ID: 20192
// Function ID: 20193
// Name: createCompounder
// Dependencies: [20193, 20200]

// Module 20192 (createCompounder)
import createCompounder from "createCompounder" /* 20193 */;
import capitalize from "capitalize" /* 20200 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
