// Module ID: 16596
// Function ID: 16597
// Dependencies: [16592]

// Module 16596
import _mod16592 from "module_16592" /* 16592 */;


export default !_mod16592(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
