// Module ID: 13626
// Function ID: 13627
// Name: useConjureAppProfileActions
// Dependencies: [13627, 2]
// Exports: default

// Module 13626 (useConjureAppProfileActions)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppProfileActions.tsx");

export default function useConjureAppProfileActions(arg0, ownerProject, arg2) {
  let obj;
  let ticket;
  let tmp3;
  if (null != arg2) {
    const obj3 = { ownerProject: null, copyProject: null, copyTicket: ticket };
    ({ project: obj2.copyProject, ticket } = arg2);
    obj = obj3;
  } else {
    obj = { ownerProject, copyProject: tmp3, copyTicket: "fileBytes" };
    tmp3 = null;
    if (tmp) {
      tmp3 = arg0;
    }
  }
  return obj;
};
