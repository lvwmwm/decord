// Module ID: 16854
// Function ID: 16855
// Dependencies: [16850]

// Module 16854
import _mod16850 from "module_16850" /* 16850 */;


export default !_mod16850(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
