// Module ID: 13043
// Function ID: 13044
// Name: ConjureAppProfileSheet
// Dependencies: [19, 17, 5302, 21, 5398, 575, 5835, 13042, 13044, 12576, 13045, 6868, 5925, 6986, 5926, 1114, 4499, 13046, 7877, 13039, 11484, 13050, 11355, 13066, 11548, 2]
// Exports: default

// Module 13043 (ConjureAppProfileSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator" /* 11355 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12576 */;
import useConjureSharedProjectFrameDefault from "useConjureSharedProjectFrame" /* 13039 */;
import openConjureAppProfileSheet from "openConjureAppProfileSheet" /* 13042 */;
import ConjureAppProfileDefault from "ConjureAppProfile" /* 13046 */;
import ConjureAppProfileActionsDefault from "ConjureAppProfileActions" /* 13066 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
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
  let creator;
  let guildId;
  let items1;
  let items2;
  let linkRemix;
  let obj7;
  let onCoverError;
  let originalCreator;
  let ref;
  let shared;
  let ticket;
  let tmp15Result;
  let tmp18Result;
  let tmp18Result2;
  let tmp6Result;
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
  let obj = require("useConjureProjectPeople");
  const conjureProjectPeople = obj.useConjureProjectPeople(shared.project);
  ({ creator, originalCreator } = conjureProjectPeople);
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
    const obj2 = { style: tmp.state, children: closure_6(require("ActivityIndicator/ActivityIndicator").ActivityIndicator, {}) };
    tmp15Result = closure_6(View, obj2);
  } else {
    const obj3 = { accessibilityViewIsModal: true, onAccessibilityEscape: hideSheet, children: items1 };
    const obj4 = { shared, guildId, channelId, ticket, onClose: hideSheet };
    items1 = [closure_6(tmp3(13050), obj4), ];
    const obj5 = { application: shared.application, coverURL: null, onCoverError, onClose: hideSheet, types: [], hasFullDescription: true, originalCreator: tmp18Result, actions: closure_7(Stack, obj7), footer: tmp18Result2 };
    tmp18Result = null;
    const tmp16 = View;
    const tmp3Result = ConjureAppProfileDefault;
    if (null != originalCreator) {
      const obj6 = { originalCreator, guildId, onClose: hideSheet };
      tmp18Result = tmp18(tmp6(11355).ConjureAppOriginalCreator, obj6);
    }
    obj7 = { spacing: nativeDefault.space.PX_16, children: items2 };
    Stack = tmp6(5925).Stack;
    const obj8 = { shared };
    items2 = [closure_6(tmp6(13050).ConjureShareIncludes, obj8), ];
    const obj9 = { remixProject: null, editProject: null, guildId, linkRemix, onClose: hideSheet };
    items2[1] = closure_6(ConjureAppProfileActionsDefault, obj9);
    tmp18Result2 = null;
    if (null != creator) {
      const obj10 = { creator, guildId, surface: tmp6Result.getConjureContextualComposerSurfaceForProject(shared.project, guildId), onClose: hideSheet };
      const tmp3Result2 = ConjureAppProfileCreatorDefault;
      tmp6Result = require("conjureContextualComposerSurface");
      tmp18Result2 = tmp18(tmp3Result2, obj10);
    }
    items1[1] = closure_6(tmp3Result, obj5);
    tmp15Result = tmp15(tmp16, obj3);
  }
  return tmp15Result;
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
