// Module ID: 10170
// Function ID: 10171
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10170 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f100761 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f100761);
  new Promise(f100761);
  return obj;
}
