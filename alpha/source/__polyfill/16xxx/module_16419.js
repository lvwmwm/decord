// Module ID: 16419
// Function ID: 16420
// Dependencies: [16404, 16400, 16420]

// Module 16419
import _mod16400 from "module_16400" /* 16400 */;
import _mod16404 from "module_16404" /* 16404 */;

const prop = Object.getOwnPropertySymbols && !_mod16404(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16400;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16420) && tmp2(16420) < 41;
    const tmp6 = !Symbol.sham && tmp2(16420) && tmp2(16420) < 41;
  }
  return tmp5;
});

export default prop;
