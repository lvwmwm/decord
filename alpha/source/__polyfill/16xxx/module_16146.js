// Module ID: 16146
// Function ID: 16147
// Dependencies: [16142]

// Module 16146
import _mod16142 from "module_16142" /* 16142 */;


export default !_mod16142(() => {
  const fn = () => {

  };
  const bindResult = fn.bind();
  const hasOwnPropertyResult = typeof bindResult !== "function" || bindResult.hasOwnProperty("prototype");
  return hasOwnPropertyResult;
});
