// Module ID: 16865
// Function ID: 16866
// Dependencies: [16850, 16846, 16866]

// Module 16865
import _mod16846 from "module_16846" /* 16846 */;
import _mod16850 from "module_16850" /* 16850 */;

const prop = Object.getOwnPropertySymbols && !_mod16850(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16846;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16866) && tmp2(16866) < 41;
    const tmp6 = !Symbol.sham && tmp2(16866) && tmp2(16866) < 41;
  }
  return tmp5;
});

export default prop;
