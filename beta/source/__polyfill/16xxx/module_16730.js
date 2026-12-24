// Module ID: 16730
// Function ID: 16731
// Dependencies: [16715, 16711, 16731]

// Module 16730
import _mod16711 from "module_16711" /* 16711 */;
import _mod16715 from "module_16715" /* 16715 */;

const prop = Object.getOwnPropertySymbols && !_mod16715(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16711;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16731) && tmp2(16731) < 41;
    const tmp6 = !Symbol.sham && tmp2(16731) && tmp2(16731) < 41;
  }
  return tmp5;
});

export default prop;
