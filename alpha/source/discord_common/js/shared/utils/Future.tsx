// Module ID: 9967
// Function ID: 9968
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9967 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f98903 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f98903);
  new Promise(f98903);
  return obj;
}
