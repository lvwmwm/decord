// Module ID: 16899
// Function ID: 16900
// Dependencies: [16900]

// Module 16899
import prop_mod from "module_16900" /* 16900 */;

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
