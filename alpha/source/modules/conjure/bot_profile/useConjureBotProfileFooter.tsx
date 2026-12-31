// Module ID: 16361
// Function ID: 16362
// Name: useConjureBotProfileFooter
// Dependencies: [11356, 9925, 14486, 2]
// Exports: default

// Module 16361 (useConjureBotProfileFooter)
import ConjureMobileExperiment from "ConjureMobileExperiment" /* 9925 */;
import useCanShowConjureContextualEntryPointDefault from "useCanShowConjureContextualEntryPoint" /* 11356 */;
import size from "module_2" /* 2 */;

let tmp;
const useConjureAppCreatorDefault = tmp(14486);
const ConjureBotProfileFooter = "ConjureBotProfileFooter";
const result = size.fileFinishedImporting("modules/conjure/bot_profile/useConjureBotProfileFooter.tsx");

export default function useConjureBotProfileFooter(arg0, arg1) {
  let isConjureMobileEnabled = useCanShowConjureContextualEntryPointDefault(arg1, ConjureBotProfileFooter);
  const obj = ConjureMobileExperiment;
  if (isConjureMobileEnabled) {
    isConjureMobileEnabled = obj.useIsConjureMobileEnabled(isConjureMobileEnabled, ConjureBotProfileFooter);
  }
  let tmp5 = null;
  const tmpResult = useConjureAppCreatorDefault;
  if (isConjureMobileEnabled) {
    tmp5 = arg0;
  }
  const tmpResultResult = tmpResult(tmp5, arg1, isConjureMobileEnabled);
  let tmp7 = null;
  if (isConjureMobileEnabled) {
    if (null != tmpResultResult.creator) {
      tmp7 = tmpResultResult;
    } else {
      tmp7 = null;
    }
  }
  return tmp7;
};
