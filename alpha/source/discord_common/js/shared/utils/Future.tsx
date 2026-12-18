// Module ID: 10079
// Function ID: 10080
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10079 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f100153 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f100153);
  new Promise(f100153);
  return obj;
}
