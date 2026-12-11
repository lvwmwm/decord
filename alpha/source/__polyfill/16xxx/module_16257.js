// Module ID: 16257
// Function ID: 16258
// Dependencies: [16242, 16238, 16258]

// Module 16257
import _mod16238 from "module_16238" /* 16238 */;
import _mod16242 from "module_16242" /* 16242 */;

const prop = Object.getOwnPropertySymbols && !_mod16242(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16238;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16258) && tmp2(16258) < 41;
    const tmp6 = !Symbol.sham && tmp2(16258) && tmp2(16258) < 41;
  }
  return tmp5;
});

export default prop;
