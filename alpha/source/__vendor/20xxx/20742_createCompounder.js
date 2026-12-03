// Module ID: 20742
// Function ID: 20743
// Name: createCompounder
// Dependencies: [20743, 20750]

// Module 20742 (createCompounder)
import createCompounder from "createCompounder" /* 20743 */;
import capitalize from "capitalize" /* 20750 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
