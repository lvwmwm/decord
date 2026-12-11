// Module ID: 16246
// Function ID: 16247
// Dependencies: [16242]

// Module 16246
import _mod16242 from "module_16242" /* 16242 */;


export default !_mod16242(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
