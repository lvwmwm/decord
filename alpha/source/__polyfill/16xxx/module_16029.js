// Module ID: 16029
// Function ID: 16030
// Dependencies: [16030]

// Module 16029
import prop_mod from "module_16030" /* 16030 */;

let prop = prop_mod;
if (prop) {
  const _Symbol = Symbol;
  prop = !Symbol.sham;
}
if (prop) {
  const _Symbol2 = Symbol;
  prop = typeof Symbol.iterator === "symbol";
}

export default prop;
