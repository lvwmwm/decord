// Module ID: 16239
// Function ID: 16240
// Dependencies: [16224, 16220, 16240]

// Module 16239
import _mod16220 from "module_16220" /* 16220 */;
import _mod16224 from "module_16224" /* 16224 */;

const prop = Object.getOwnPropertySymbols && !_mod16224(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16220;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16240) && tmp2(16240) < 41;
    const tmp6 = !Symbol.sham && tmp2(16240) && tmp2(16240) < 41;
  }
  return tmp5;
});

export default prop;
