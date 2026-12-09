// Module ID: 9921
// Function ID: 9922
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9921 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f98582 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f98582);
  new Promise(f98582);
  return obj;
}
