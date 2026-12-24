// Module ID: 14307
// Function ID: 14308
// Name: useConjureAppCreator
// Dependencies: [19, 14308, 14310, 14311, 2]
// Exports: default

// Module 14307 (useConjureAppCreator)
import react_native from "react-native" /* 14311 */;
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
  const items1 = [owner, project, remixProject, editProject, conjureProjectId, isSettled, isSettled2];
  return remixProject.useMemo(() => ({ creator: owner, project, remixProject, editProject, isSettled: null != conjureProjectId && isSettled && isSettled2 }), items1);
};
