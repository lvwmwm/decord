// Module ID: 10063
// Function ID: 10064
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10063 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f99945 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f99945);
  new Promise(f99945);
  return obj;
}
