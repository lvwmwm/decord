// Module ID: 16369
// Function ID: 16370
// Dependencies: [16365]

// Module 16369
import _mod16365 from "module_16365" /* 16365 */;


export default !_mod16365(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
