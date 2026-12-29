// Module ID: 16802
// Function ID: 16803
// Dependencies: [16787, 16783, 16803]

// Module 16802
import _mod16783 from "module_16783" /* 16783 */;
import _mod16787 from "module_16787" /* 16787 */;

const prop = Object.getOwnPropertySymbols && !_mod16787(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16783;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16803) && tmp2(16803) < 41;
    const tmp6 = !Symbol.sham && tmp2(16803) && tmp2(16803) < 41;
  }
  return tmp5;
});

export default prop;
