// Module ID: 16159
// Function ID: 16160
// Dependencies: [16155]

// Module 16159
import _mod16155 from "module_16155" /* 16155 */;


export default !_mod16155(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
