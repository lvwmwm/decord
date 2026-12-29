// Module ID: 11328
// Function ID: 11329
// Name: ConjureProgressSteps
// Dependencies: [2]
// Exports: buildConjureProgressSteps

// Module 11328 (ConjureProgressSteps)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/shared/ConjureProgressSteps.tsx");

export function buildConjureProgressSteps(labels, step, stringResult, arg3) {
  let closure_1 = step;
  let closure_2 = stringResult;
  let closure_3 = arg3;
  const items = ["step-0", "step-1", "step-2"];
  return items.map((id, index) => {
    let tmp3;
    let str = "failed";
    if (closure_3 !== index) {
      let str2 = "done";
      if (index >= step) {
        let str3 = "pending";
        if (index === tmp2) {
          str3 = "active";
        }
        str2 = str3;
      }
      str = str2;
    }
    const obj = { id, label: labels[index], detail: tmp3, status: str };
    if (index === step) {
      tmp3 = closure_2;
    }
    return obj;
  });
}
