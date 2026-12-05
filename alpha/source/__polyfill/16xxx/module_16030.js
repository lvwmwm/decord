// Module ID: 16030
// Function ID: 16031
// Dependencies: [16015, 16011, 16031]

// Module 16030
import _mod16011 from "module_16011" /* 16011 */;
import _mod16015 from "module_16015" /* 16015 */;

const prop = Object.getOwnPropertySymbols && !_mod16015(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16011;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16031) && tmp2(16031) < 41;
    const tmp6 = !Symbol.sham && tmp2(16031) && tmp2(16031) < 41;
  }
  return tmp5;
});

export default prop;
