// Module ID: 21059
// Function ID: 21060
// Name: createCompounder
// Dependencies: [21060, 21067]

// Module 21059 (createCompounder)
import createCompounder from "createCompounder" /* 21060 */;
import capitalize from "capitalize" /* 21067 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
