// Module ID: 16380
// Function ID: 16381
// Dependencies: [16365, 16361, 16381]

// Module 16380
import _mod16361 from "module_16361" /* 16361 */;
import _mod16365 from "module_16365" /* 16365 */;

const prop = Object.getOwnPropertySymbols && !_mod16365(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16361;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16381) && tmp2(16381) < 41;
    const tmp6 = !Symbol.sham && tmp2(16381) && tmp2(16381) < 41;
  }
  return tmp5;
});

export default prop;
