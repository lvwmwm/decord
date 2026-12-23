// Module ID: 10167
// Function ID: 10168
// Name: Future
// Dependencies: [2]
// Exports: Future

// Module 10167 (Future)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/shared/utils/Future.tsx");

export function Future() {
  const f100648 = (resolve, reject) => {
    obj.resolve = resolve;
    obj.reject = reject;
  };
  const obj = Object.create(new.target.prototype);
  obj.promise = new Promise(f100648);
  new Promise(f100648);
  return obj;
}
