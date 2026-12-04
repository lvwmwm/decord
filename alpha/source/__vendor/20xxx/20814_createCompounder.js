// Module ID: 20814
// Function ID: 20815
// Name: createCompounder
// Dependencies: [20815, 20822]

// Module 20814 (createCompounder)
import createCompounder from "createCompounder" /* 20815 */;
import capitalize from "capitalize" /* 20822 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
