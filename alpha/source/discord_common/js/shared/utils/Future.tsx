// Module ID: 10052
// Function ID: 10053
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10052 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f97275 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f97275);
  new Promise(f97275);
  return obj;
}
