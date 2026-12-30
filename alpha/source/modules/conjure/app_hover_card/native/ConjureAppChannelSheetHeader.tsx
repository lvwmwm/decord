// Module ID: 14408
// Function ID: 14409
// Name: ConjureAppChannelSheetHeader
// Dependencies: [19, 5552, 21, 504, 12459, 12934, 12955, 12956, 2]
// Exports: default

// Module 14408 (ConjureAppChannelSheetHeader)
import Fragment from "Fragment" /* 21 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12459 */;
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
  let originalCreator;
  let remixProject;
  ({ application, creator, originalCreator } = arg0);
  ({ coverURL, onCoverError } = arg0);
  if (originalCreator === undefined) {
    originalCreator = null;
  }
  ({ guildId, onClose } = arg0);
  const conjureProjectId = application.conjureProjectId;
  let tmp2 = dependencyMap;
  ({ remixProject, editProject } = arg0);
  const tmp = conjureProjectId;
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
  let tmp5Result = null;
  stateFromStores(12934);
  if (null != originalCreator) {
    const obj3 = { originalCreator, guildId, onClose };
    tmp5Result = tmp5(tmp(12955).ConjureAppOriginalCreator, obj3);
  }
  let tmp5Result2 = null;
  if (null != creator) {
    const obj4 = { creator, isCopy: null != originalCreator, guildId, onClose };
    tmp5Result2 = tmp5(tmp6(12955), obj4);
  }
  return <tmp7 application={application} coverURL={coverURL} onCoverError={onCoverError} onClose={onClose} types={memo} originalCreator={tmp5Result} actions={null} footer={tmp5Result2} />;
};
