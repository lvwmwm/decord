// Module ID: 16197
// Function ID: 16198
// Dependencies: [16182, 16178, 16198]

// Module 16197
import _mod16178 from "module_16178" /* 16178 */;
import _mod16182 from "module_16182" /* 16182 */;

const prop = Object.getOwnPropertySymbols && !_mod16182(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16178;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16198) && tmp2(16198) < 41;
    const tmp6 = !Symbol.sham && tmp2(16198) && tmp2(16198) < 41;
  }
  return tmp5;
});

export default prop;
