// Module ID: 16090
// Function ID: 16091
// Dependencies: [16086]

// Module 16090
import _mod16086 from "module_16086" /* 16086 */;


export default !_mod16086(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
