// Module ID: 10171
// Function ID: 10172
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10171 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f100854 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f100854);
  new Promise(f100854);
  return obj;
}
