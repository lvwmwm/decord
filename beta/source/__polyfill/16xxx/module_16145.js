// Module ID: 16145
// Function ID: 16146
// Dependencies: [16141]

// Module 16145
import _mod16141 from "module_16141" /* 16141 */;


export default !_mod16141(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
