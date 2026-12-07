// Module ID: 17600
// Function ID: 17601
// Name: _regeneratorRuntime
// Dependencies: [17601]

// Module 17600 (_regeneratorRuntime)
import _regeneratorRuntime from "_regeneratorRuntime" /* 17601 */;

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
