// Module ID: 16607
// Function ID: 16608
// Dependencies: [16592, 16588, 16608]

// Module 16607
import _mod16588 from "module_16588" /* 16588 */;
import _mod16592 from "module_16592" /* 16592 */;

const prop = Object.getOwnPropertySymbols && !_mod16592(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16588;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16608) && tmp2(16608) < 41;
    const tmp6 = !Symbol.sham && tmp2(16608) && tmp2(16608) < 41;
  }
  return tmp5;
});

export default prop;
