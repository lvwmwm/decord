// Module ID: 12710
// Function ID: 12711
// Name: ConjureAppProfileSheet
// Dependencies: [19, 17, 5203, 21, 5299, 575, 5736, 12709, 12711, 12241, 12712, 6769, 5826, 6887, 5827, 1114, 4434, 12713, 7776, 12706, 12717, 12737, 12755, 12756, 2]
// Exports: default

// Module 12710 (ConjureAppProfileSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12241 */;
import useConjureSharedProjectFrameDefault from "useConjureSharedProjectFrame" /* 12706 */;
import openConjureAppProfileSheet from "openConjureAppProfileSheet" /* 12709 */;
import ConjureAppProfileDefault from "ConjureAppProfile" /* 12713 */;
import ConjureAppProfileActionsDefault from "ConjureAppProfileActions" /* 12737 */;
import useConjureProjectPeople from "useConjureProjectPeople" /* 12755 */;
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator" /* 12756 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let metroImportDefault;
let metroRequire;
let obj2;
function hideSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
}
function ReadyProfileSheetContent(arg0) {
  let Stack;
  let channelId;
  let closure_0;
  let guildId;
  let items1;
  let items2;
  let linkRemix;
  let obj5;
  let obj8;
  let onCoverError;
  let ref;
  let shared;
  let ticket;
  let tmp10;
  ({ shared, guildId, channelId } = arg0);
  _require = undefined;
  importDefault = undefined;
  ({ ticket, linkRemix, onCoverError } = arg0);
  let tmp = closure_8();
  if (channelId == null) {
    channelId = SelectedChannelStore.getChannelId();
  }
  if (channelId == null) {
    channelId = null;
  }
  const tmp5 = useConjureSharedProjectFrameDefault(shared.project, shared.application, { guildId, channelId });
  _require = tmp5;
  importDefault = react.useRef(false);
  const items = [tmp5];
  const effect = react.useEffect(() => {
    let current = null == closure_0;
    const tmp = closure_0;
    if (!current) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      const obj = ActionSheetActionCreatorsDefault;
      obj.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
      tmp();
    }
  }, items);
  if (null != tmp5) {
    let obj = { style: tmp.state, children: closure_6(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}) };
    tmp10 = closure_6(View, obj);
  } else {
    const obj2 = { accessibilityViewIsModal: true, onAccessibilityEscape: hideSheet, children: items1 };
    const obj3 = { shared, guildId, channelId, ticket, onClose: hideSheet };
    items1 = [closure_6(tmp3(12717), obj3), ];
    const obj4 = { application: shared.application, coverURL: null, onCoverError, onClose: hideSheet, types: [], hasFullDescription: true, actions: closure_7(Stack, obj5), footer: closure_6(Creator, obj8) };
    obj5 = { spacing: nativeDefault.space.PX_16, children: items2 };
    const tmp3Result = ConjureAppProfileDefault;
    Stack = require("Stack/Stack").Stack;
    const obj6 = { shared };
    items2 = [closure_6(require("ConjureRecipientFrame").ConjureShareIncludes, obj6), ];
    const obj7 = { remixProject: null, editProject: null, guildId, linkRemix, onClose: hideSheet };
    items2[1] = closure_6(ConjureAppProfileActionsDefault, obj7);
    obj8 = { project: shared.project, guildId };
    items1[1] = closure_6(tmp3Result, obj4);
    tmp10 = closure_7(View, obj2);
  }
  return tmp10;
}
function Creator(arg0) {
  let guildId;
  let project;
  ({ project, guildId } = arg0);
  const obj = useConjureProjectPeople;
  const creator = obj.useConjureProjectPeople(project).creator;
  let tmp2 = null;
  if (null != creator) {
    const obj2 = { creator, guildId, onClose: hideSheet };
    tmp2 = metroRequire(ConjureAppProfileCreatorDefault, obj2);
  }
  return tmp2;
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let obj = { state: obj2, notice: { flexShrink: 1 } };
obj2 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx");

export default function ConjureAppProfileSheet(ticket) {
  let Text;
  let application;
  let applicationId;
  let channelId;
  let children;
  let coverURL;
  let guildId;
  let intl;
  let items2;
  let mQma36;
  let obj3;
  let onCoverError;
  let string;
  ticket = ticket.ticket;
  let project;
  let project1;
  ({ applicationId, guildId, channelId } = ticket);
  const tmp = closure_8();
  const tmp4 = project(project1[8])(applicationId, ticket);
  project = null;
  if ("ready" === tmp4.type) {
    project = tmp4.project;
  }
  project1 = null;
  if ("ready" === tmp4.type) {
    project1 = null;
    if (tmp4.canRemix) {
      project1 = tmp4.project;
    }
  }
  const items = [project1, ticket];
  const items1 = [project];
  const memo = react.useMemo(() => ({ project: project1, ticket }), items);
  const memo1 = react.useMemo(() => {
    let supported_surfaces;
    const conjureSharedProjectTypes = conjureSharedProjectSurfaces.conjureSharedProjectTypes;
    conjureSharedProjectSurfaces;
    if (project != null) {
      supported_surfaces = project.supported_surfaces;
    }
    if (supported_surfaces == null) {
      supported_surfaces = [];
    }
    return conjureSharedProjectTypes(supported_surfaces);
  }, items1);
  if ("ready" === tmp4.type) {
    application = tmp4.application;
  } else {
    application = null;
  }
  ({ coverURL, onCoverError } = project(project1[10])(application));
  const type = tmp4.type;
  project(project1[10])(application);
  if ("loading" === type) {
    const obj2 = { style: tmp.state, children: closure_6(ticket(project1[11]).ActivityIndicator, {}) };
    children = closure_6(View, obj2);
  } else {
    if ("unavailable" !== type) {
      if ("no_access" !== type) {
        if ("expired" !== type) {
          if ("info_only" === type) {
            const obj = { application: tmp4.application, coverURL, onCoverError, onClose: hideSheet, types: memo1, hasFullDescription: true, actions: closure_6(Text, obj3) };
            obj3 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(project(project1[16])["2DSRxV"]) };
            const tmp2Result = project(project1[17]);
            Text = ticket(tmp3[14]).Text;
            intl = ticket(tmp3[15]).intl;
            children = closure_6(tmp2Result, obj);
          } else if ("ready" === type) {
            const obj4 = { shared: tmp4, guildId, channelId, ticket, linkRemix: memo, onCoverError };
            children = closure_6(ReadyProfileSheetContent, obj4);
          }
        }
      }
    }
    const obj5 = { direction: "horizontal", spacing: project(project1[5]).space.PX_8, align: "center", justify: "center", style: tmp.state, children: items2 };
    const Stack = ticket(tmp3[12]).Stack;
    const obj6 = { size: "sm", color: project(project1[5]).colors.TEXT_MUTED };
    const LockIcon = ticket(tmp3[13]).LockIcon;
    items2 = [closure_6(LockIcon, obj6), ];
    const obj7 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: string(mQma36) };
    const Text2 = ticket(tmp3[14]).Text;
    const intl2 = ticket(tmp3[15]).intl;
    string = intl2.string;
    const tmp16 = closure_7;
    const tmp18 = closure_6;
    if ("expired" === tmp4.type) {
      mQma36 = tmp2(tmp3[16]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[16]).mQma36;
    }
    items2[1] = tmp18(Text2, obj7);
    children = tmp16(Stack, obj5);
  }
  let handleDisabled = "info_only" === tmp4.type;
  const ActionSheet = ticket(tmp3[18]).ActionSheet;
  const tmp22 = closure_6;
  if (handleDisabled) {
    handleDisabled = null != coverURL;
  }
  return tmp22(ActionSheet, { startExpanded: true, handleDisabled, children });
};
