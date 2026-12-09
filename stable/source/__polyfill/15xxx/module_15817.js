// Module ID: 15817
// Function ID: 15818
// Dependencies: [15802, 15798, 15818]

// Module 15817
import _mod15798 from "module_15798" /* 15798 */;
import _mod15802 from "module_15802" /* 15802 */;

const prop = Object.getOwnPropertySymbols && !_mod15802(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod15798;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(15818) && tmp2(15818) < 41;
    const tmp6 = !Symbol.sham && tmp2(15818) && tmp2(15818) < 41;
  }
  return tmp5;
});

export default prop;
