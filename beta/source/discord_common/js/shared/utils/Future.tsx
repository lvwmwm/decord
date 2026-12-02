// Module ID: 10109
// Function ID: 10110
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10109 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f97499 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f97499);
  new Promise(f97499);
  return obj;
}
