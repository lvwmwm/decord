// Module ID: 20583
// Function ID: 20584
// Name: createCompounder
// Dependencies: [20584, 20591]

// Module 20583 (createCompounder)
import createCompounder from "createCompounder" /* 20584 */;
import capitalize from "capitalize" /* 20591 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
