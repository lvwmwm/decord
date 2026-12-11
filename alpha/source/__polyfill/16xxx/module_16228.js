// Module ID: 16228
// Function ID: 16229
// Dependencies: [16224]

// Module 16228
import _mod16224 from "module_16224" /* 16224 */;


export default !_mod16224(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
