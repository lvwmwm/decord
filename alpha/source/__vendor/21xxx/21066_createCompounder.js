// Module ID: 21066
// Function ID: 21067
// Name: createCompounder
// Dependencies: [21067, 21074]

// Module 21066 (createCompounder)
import createCompounder from "createCompounder" /* 21067 */;
import capitalize from "capitalize" /* 21074 */;


export default createCompounder((arg0, str, arg2) => {
  const formatted = str.toLowerCase();
  let tmp2 = formatted;
  if (arg2) {
    tmp2 = capitalize(formatted);
  }
  return arg0 + tmp2;
});
