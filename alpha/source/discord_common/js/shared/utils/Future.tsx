// Module ID: 9898
// Function ID: 9899
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9898 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f98080 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f98080);
  new Promise(f98080);
  return obj;
}
