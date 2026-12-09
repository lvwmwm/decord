// Module ID: 15806
// Function ID: 15807
// Dependencies: [15802]

// Module 15806
import _mod15802 from "module_15802" /* 15802 */;


export default !_mod15802(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
