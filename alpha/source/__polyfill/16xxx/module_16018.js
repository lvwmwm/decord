// Module ID: 16018
// Function ID: 16019
// Dependencies: [16014]

// Module 16018
import _mod16014 from "module_16014" /* 16014 */;


export default !_mod16014(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
