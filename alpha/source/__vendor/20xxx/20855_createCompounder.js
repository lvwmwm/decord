// Module ID: 20855
// Function ID: 20856
// Name: createCompounder
// Dependencies: [20856, 20863]

// Module 20855 (createCompounder)
import createCompounder from "createCompounder" /* 20856 */;
import capitalize from "capitalize" /* 20863 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
