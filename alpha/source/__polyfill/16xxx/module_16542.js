// Module ID: 16542
// Function ID: 16543
// Dependencies: [16527, 16523, 16543]

// Module 16542
import _mod16523 from "module_16523" /* 16523 */;
import _mod16527 from "module_16527" /* 16527 */;

const prop = Object.getOwnPropertySymbols && !_mod16527(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16523;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16543) && tmp2(16543) < 41;
    const tmp6 = !Symbol.sham && tmp2(16543) && tmp2(16543) < 41;
  }
  return tmp5;
});

export default prop;
