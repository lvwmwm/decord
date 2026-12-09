// Module ID: 9899
// Function ID: 9900
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 9899 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f98145 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f98145);
  new Promise(f98145);
  return obj;
}
