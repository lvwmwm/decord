// Module ID: 10169
// Function ID: 10170
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10169 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f101193 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f101193);
  new Promise(f101193);
  return obj;
}
