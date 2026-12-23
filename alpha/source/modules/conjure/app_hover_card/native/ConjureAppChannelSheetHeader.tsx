// Module ID: 14314
// Function ID: 14315
// Name: ConjureAppChannelSheetHeader
// Dependencies: [19, 5552, 21, 504, 12357, 12830, 12854, 12873, 2]
// Exports: default

// Module 14314 (ConjureAppChannelSheetHeader)
import Fragment from "Fragment" /* 21 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12357 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppChannelSheetHeader.tsx");

export default function ConjureAppChannelSheetHeader(arg0) {
  let application;
  let coverURL;
  let creator;
  let editProject;
  let guildId;
  let onClose;
  let onCoverError;
  let remixProject;
  ({ application, creator, guildId, onClose } = arg0);
  const conjureProjectId = application.conjureProjectId;
  ({ coverURL, onCoverError, remixProject, editProject } = arg0);
  const tmp = dependencyMap;
  let items = [ConjureProjectStore];
  const items1 = [conjureProjectId];
  const obj = conjureProjectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let tmp2;
    if (null != conjureProjectId) {
      const project = ConjureProjectStore.getProject(tmp);
      let supported_surfaces;
      if (project != null) {
        supported_surfaces = project.supported_surfaces;
      }
      tmp2 = supported_surfaces;
    }
    return tmp2;
  }, items1);
  const items2 = [stateFromStores];
  const memo = react.useMemo(() => {
    let items = stateFromStores;
    const conjureSharedProjectTypes = conjureSharedProjectSurfaces.conjureSharedProjectTypes;
    conjureSharedProjectSurfaces;
    if (stateFromStores == null) {
      items = [];
    }
    return conjureSharedProjectTypes(items);
  }, items2);
  stateFromStores(12830);
  let tmp4Result = null;
  const tmp5 = stateFromStores;
  if (null != creator) {
    const obj3 = { creator, guildId, onClose };
    tmp4Result = tmp4(tmp5(12873), obj3);
  }
  return <tmp6 application={application} coverURL={coverURL} onCoverError={onCoverError} onClose={onClose} types={memo} actions={null} footer={tmp4Result} />;
};
