// Module ID: 9974
// Function ID: 9975
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9974 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f99166 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f99166);
  new Promise(f99166);
  return obj;
}
