// Module ID: 10165
// Function ID: 10166
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10165 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f100627 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f100627);
  new Promise(f100627);
  return obj;
}
