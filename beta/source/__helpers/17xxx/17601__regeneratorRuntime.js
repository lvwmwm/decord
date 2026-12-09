// Module ID: 17601
// Function ID: 17602
// Name: _regeneratorRuntime
// Dependencies: [17602]

// Module 17601 (_regeneratorRuntime)
import _regeneratorRuntime from "_regeneratorRuntime" /* 17602 */;

const tmp = _regeneratorRuntime();
try {
  globalThis.regeneratorRuntime = tmp;
} catch (err) {
  const _globalThis = globalThis;
  if (typeof globalThis === "object") {
    const _globalThis2 = globalThis;
    globalThis.regeneratorRuntime = tmp;
  } else {
    const _Function = Function;
    Function("r", "regeneratorRuntime = r")(tmp);
  }
}

export default tmp;
