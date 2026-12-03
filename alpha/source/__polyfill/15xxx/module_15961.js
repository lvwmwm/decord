// Module ID: 15961
// Function ID: 15962
// Dependencies: [15946, 15942, 15962]

// Module 15961
import _mod15942 from "module_15942" /* 15942 */;
import _mod15946 from "module_15946" /* 15946 */;

const prop = Object.getOwnPropertySymbols && !_mod15946(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod15942;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(15962) && tmp2(15962) < 41;
    const tmp6 = !Symbol.sham && tmp2(15962) && tmp2(15962) < 41;
  }
  return tmp5;
});

export default prop;
