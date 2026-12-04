// Module ID: 5036
// Function ID: 5037
// Name: importWithRetry
// Dependencies: [5037, 2]
// Exports: awaitOnline, importWithRetry, pausedPromise, setAwaitOnline

// Module 5036 (importWithRetry)
import retryAsyncDefault from "retryAsync" /* 5037 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function awaitOnline() {
  return Promise.resolve();
}
const result = size.fileFinishedImporting("../discord_common/js/packages/code-splitting/importWithRetry.tsx");

export { awaitOnline };
export function setAwaitOnline(arg0) {
  awaitOnline = arg0;
}
export function pausedPromise(arg0) {
  let closure_0 = arg0;
  const promise = new Promise((arg0) => setTimeout(arg0, closure_0));
  return promise;
}
export function importWithRetry(arg0) {
  let name;
  let webpackId;
  ({ createPromise: require, webpackId: importDefault, name: dependencyMap } = arg0);
  let obj = {
    maxAttempts: 51,
    delayMs(arg0) {
      return Math.min(5000, 500 * 2 ** (arg0 - 1));
    },
    isRetryable() {
      return !(importDefault in require.cache);
    },
    beforeRetry() {
      return awaitOnline();
    }
  };
  return retryAsyncDefault(() => {
    let obj2;
    const obj = { detail: obj2 };
    obj2 = { webpackId: importDefault, name: dependencyMap };
    performance.mark("importWithRetry:start", obj);
    return require();
  }, obj);
}
