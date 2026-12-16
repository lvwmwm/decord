// Module ID: 16378
// Function ID: 16379
// Dependencies: [16363, 16359, 16379]

// Module 16378
import _mod16359 from "module_16359" /* 16359 */;
import _mod16363 from "module_16363" /* 16363 */;

const prop = Object.getOwnPropertySymbols && !_mod16363(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16359;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16379) && tmp2(16379) < 41;
    const tmp6 = !Symbol.sham && tmp2(16379) && tmp2(16379) < 41;
  }
  return tmp5;
});

export default prop;
