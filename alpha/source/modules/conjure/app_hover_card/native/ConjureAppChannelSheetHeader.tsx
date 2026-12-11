// Module ID: 13890
// Function ID: 13891
// Name: ConjureAppChannelSheetHeader
// Dependencies: [19, 5425, 21, 504, 11910, 13891, 13896, 13915, 2]
// Exports: default

// Module 13890 (ConjureAppChannelSheetHeader)
import Fragment from "Fragment" /* 21 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11910 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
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
  stateFromStores(13891);
  let tmp4Result = null;
  const tmp5 = stateFromStores;
  if (null != creator) {
    const obj3 = { creator, guildId, onClose };
    tmp4Result = tmp4(tmp5(13915), obj3);
  }
  return <tmp6 application={application} coverURL={coverURL} onCoverError={onCoverError} onClose={onClose} types={memo} actions={null} footer={tmp4Result} />;
};
