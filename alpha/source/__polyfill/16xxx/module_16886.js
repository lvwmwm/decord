// Module ID: 16886
// Function ID: 16887
// Dependencies: [16871, 16867, 16887]

// Module 16886
import _mod16867 from "module_16867" /* 16867 */;
import _mod16871 from "module_16871" /* 16871 */;

const prop = Object.getOwnPropertySymbols && !_mod16871(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16867;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16887) && tmp2(16887) < 41;
    const tmp6 = !Symbol.sham && tmp2(16887) && tmp2(16887) < 41;
  }
  return tmp5;
});

export default prop;
