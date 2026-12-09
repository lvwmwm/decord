// Module ID: 16156
// Function ID: 16157
// Dependencies: [16141, 16137, 16157]

// Module 16156
import _mod16137 from "module_16137" /* 16137 */;
import _mod16141 from "module_16141" /* 16141 */;

const prop = Object.getOwnPropertySymbols && !_mod16141(() => {
  const SymbolResult = Symbol("symbol detection");
  const obj = _mod16137;
  const StringResult = obj.String(SymbolResult);
  let tmp5 = !StringResult;
  if (StringResult) {
    const _Object = Object;
    const _Symbol = Symbol;
    tmp5 = !(Object(SymbolResult) instanceof Symbol);
  }
  if (!tmp5) {
    const _Symbol2 = Symbol;
    tmp5 = !Symbol.sham && tmp2(16157) && tmp2(16157) < 41;
    const tmp6 = !Symbol.sham && tmp2(16157) && tmp2(16157) < 41;
  }
  return tmp5;
});

export default prop;
