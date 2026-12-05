// Module ID: 13748
// Function ID: 13749
// Name: useConjureAppCreator
// Dependencies: [19, 13749, 13750, 13751, 2]
// Exports: default

// Module 13748 (useConjureAppCreator)
import react_native from "react-native" /* 13751 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppCreator.tsx");

export default function useConjureAppCreator(conjureProjectId, arg1, arg2) {
  let closure_1;
  let remixProject;
  let closure_0 = conjureProjectId;
  importDefault = arg2;
  let tmp = importDefault;
  conjureProjectId = undefined;
  const tmp2 = remixProject;
  const tmp3 = require("useConjureAppProject");
  if (conjureProjectId != null) {
    conjureProjectId = conjureProjectId.conjureProjectId;
  }
  if (conjureProjectId == null) {
    conjureProjectId = null;
  }
  const tmp3Result = tmp3(conjureProjectId, arg1, arg2);
  remixProject = tmp3Result.remixProject;
  const editProject = tmp3Result.editProject;
  const isSettled = tmp3Result.isSettled;
  const tmp6 = tmp(tmp2[2])(tmp3Result.project, arg2);
  const owner = tmp6.owner;
  const isSettled2 = tmp6.isSettled;
  let avatarURL;
  if (owner != null) {
    avatarURL = owner.getAvatarURL(arg1, 32);
  }
  const items = [arg2, avatarURL];
  const effect = editProject.useEffect(() => {
    const tmp = closure_1 && null != avatarURL;
    if (tmp) {
      const obj = react_native;
      obj.preloadImage(avatarURL);
    }
  }, items);
  const items1 = [owner, remixProject, editProject, conjureProjectId, isSettled, isSettled2];
  return editProject.useMemo(() => ({ creator: owner, remixProject, editProject, isSettled: null != conjureProjectId && isSettled && isSettled2 }), items1);
};
