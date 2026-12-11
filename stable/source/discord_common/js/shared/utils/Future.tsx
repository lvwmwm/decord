// Module ID: 10110
// Function ID: 10111
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10110 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f97500 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f97500);
  new Promise(f97500);
  return obj;
}
