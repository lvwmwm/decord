// Module ID: 14486
// Function ID: 14487
// Name: useConjureAppCreator
// Dependencies: [19, 14487, 11025, 14489, 2]
// Exports: default

// Module 14486 (useConjureAppCreator)
import react_native from "react-native" /* 14489 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureAppCreator.tsx");

export default function useConjureAppCreator(conjureProjectId, arg1, arg2) {
  let closure_1;
  let project;
  let closure_0 = conjureProjectId;
  importDefault = arg2;
  let tmp = importDefault;
  conjureProjectId = undefined;
  const tmp2 = project;
  const tmp3 = require("useConjureAppProject");
  if (conjureProjectId != null) {
    conjureProjectId = conjureProjectId.conjureProjectId;
  }
  if (conjureProjectId == null) {
    conjureProjectId = null;
  }
  const tmp3Result = tmp3(conjureProjectId, arg1, arg2);
  project = tmp3Result.project;
  const remixProject = tmp3Result.remixProject;
  const editProject = tmp3Result.editProject;
  const isSettled = tmp3Result.isSettled;
  const tmp6 = tmp(tmp2[2])(project, arg2);
  const owner = tmp6.owner;
  let originalOwner = tmp6.originalOwner;
  let tmp7 = null;
  if (undefined !== originalOwner) {
    tmp7 = originalOwner;
  }
  originalOwner = tmp7;
  const isSettled2 = tmp6.isSettled;
  let avatarURL;
  if (owner != null) {
    avatarURL = owner.getAvatarURL(arg1, 32);
  }
  const items = [arg2, avatarURL];
  const effect = remixProject.useEffect(() => {
    const tmp = closure_1 && typeof avatarURL === "string";
    if (tmp) {
      const obj = react_native;
      obj.preloadImage(avatarURL);
    }
  }, items);
  const items1 = [owner, tmp7, project, remixProject, editProject, conjureProjectId, isSettled, isSettled2];
  return remixProject.useMemo(() => ({ creator: owner, originalCreator: originalOwner, project, remixProject, editProject, isSettled: null != conjureProjectId && isSettled && isSettled2 }), items1);
};
