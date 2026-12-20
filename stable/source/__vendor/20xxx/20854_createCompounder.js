// Module ID: 20854
// Function ID: 20855
// Name: createCompounder
// Dependencies: [20855, 20862]

// Module 20854 (createCompounder)
import createCompounder from "createCompounder" /* 20855 */;
import capitalize from "capitalize" /* 20862 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
