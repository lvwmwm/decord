// Module ID: 15950
// Function ID: 15951
// Dependencies: [15946]

// Module 15950
import _mod15946 from "module_15946" /* 15946 */;


export default !_mod15946(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
