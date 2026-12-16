// Module ID: 18771
// Function ID: 18772
// Name: NativeICYMIUtils
// Dependencies: [5757, 18772, 2124, 18773, 2]
// Exports: pushICYMIInfoModal

// Module 18771 (NativeICYMIUtils)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import ICYMIInfoModalTypes from "ICYMIInfoModalTypes" /* 18773 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/icymi/native/NativeICYMIUtils.tsx");

export function pushICYMIInfoModal(arg0) {
  let extendedOnboarding;
  let skipIntro;
  ({ extendedOnboarding, skipIntro } = arg0);
  const pushLazy = ModalActionCreatorsDefault.pushLazy;
  ModalActionCreatorsDefault;
  const obj = { extendedOnboarding, skipIntro };
  const tmp2 = asyncRequire(18772, dependencyMap.paths);
  pushLazy(tmp2, obj, ICYMIInfoModalTypes.ICYMI_INFO_MODAL_KEY, { presentation: "fullScreenModal" });
}
