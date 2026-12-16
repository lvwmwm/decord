// Module ID: 16158
// Function ID: 16159
// Dependencies: [16143, 16139, 16159]

// Module 16158
import _mod16139 from "module_16139" /* 16139 */;
import _mod16143 from "module_16143" /* 16143 */;

const prop = Object.getOwnPropertySymbols && !_mod16143(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16139;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16159) && tmp2(16159) < 41;
    const tmp6 = !Symbol.sham && tmp2(16159) && tmp2(16159) < 41;
  }
  return tmp5;
});

export default prop;
