// Module ID: 12547
// Function ID: 12548
// Name: ConjureAppProfileSheet
// Dependencies: [19, 17, 5219, 21, 5315, 575, 5755, 12546, 12548, 12014, 12549, 6787, 5845, 6905, 5846, 1114, 4454, 12550, 12555, 12575, 7794, 12601, 12602, 2]
// Exports: default

// Module 12547 (ConjureAppProfileSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 12014 */;
import openConjureAppProfileSheet from "openConjureAppProfileSheet" /* 12546 */;
import useConjureProjectPeople from "useConjureProjectPeople" /* 12601 */;
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator" /* 12602 */;
import react from "react" /* 19 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5219 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let obj2;
function hideSheet() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet(openConjureAppProfileSheet.CONJURE_APP_PROFILE_SHEET_KEY);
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

export default function ConjureAppProfileSheet(applicationId) {
  let Stack;
  let Text;
  let application;
  let channelId;
  let coverURL;
  let guildId;
  let intl;
  let items2;
  let items3;
  let items4;
  let mQma36;
  let obj4;
  let obj7;
  let onCoverError;
  let string;
  let ticket;
  let tmp21Result;
  let tmp32Result;
  ({ guildId, channelId, ticket } = applicationId);
  let project;
  let project1;
  applicationId = applicationId.applicationId;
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
    tmp21Result = closure_6(View, obj2);
  } else {
    if ("unavailable" !== type) {
      if ("no_access" !== type) {
        if ("expired" !== type) {
          if ("info_only" === type) {
            const obj3 = { application: tmp4.application, coverURL, onCoverError, onClose: hideSheet, types: memo1, hasFullDescription: true, actions: closure_6(Text, obj4) };
            obj4 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(project(project1[16])["2DSRxV"]) };
            const tmp2Result = project(project1[17]);
            Text = ticket(tmp3[14]).Text;
            intl = ticket(tmp3[15]).intl;
            tmp21Result = closure_6(tmp2Result, obj3);
          } else if ("ready" === type) {
            const obj5 = { accessibilityViewIsModal: true, onAccessibilityEscape: hideSheet, children: items2 };
            const obj6 = { shared: tmp4, guildId, channelId, ticket };
            const tmp2Result3 = project(project1[18]);
            const tmp30 = View;
            if (channelId == null) {
              channelId = SelectedChannelStore.getChannelId();
            }
            if (channelId == null) {
              channelId = null;
            }
            items2 = [closure_6(tmp2Result3, obj6), ];
            const obj = { application: tmp4.application, coverURL: null, onCoverError, onClose: hideSheet, types: [], hasFullDescription: true, actions: closure_7(Stack, obj7), footer: tmp32Result };
            obj7 = { spacing: project(project1[5]).space.PX_16, children: items3 };
            const tmp2Result4 = project(project1[17]);
            Stack = ticket(tmp3[12]).Stack;
            const obj8 = { shared: tmp4 };
            items3 = [closure_6(ticket(project1[18]).ConjureShareIncludes, obj8), ];
            const obj9 = { remixProject: null, editProject: null, guildId, linkRemix: memo, onClose: hideSheet };
            items3[1] = closure_6(project(project1[19]), obj9);
            tmp32Result = null;
            if (null != project) {
              const obj10 = { project, guildId };
              tmp32Result = tmp32(Creator, obj10);
            }
            items2[1] = closure_6(tmp2Result4, obj);
            tmp21Result = tmp29(tmp30, obj5);
          }
        }
      }
    }
    const obj11 = { direction: "horizontal", spacing: project(project1[5]).space.PX_8, align: "center", justify: "center", style: tmp.state, children: items4 };
    const Stack2 = ticket(tmp3[12]).Stack;
    const obj12 = { size: "sm", color: project(project1[5]).colors.TEXT_MUTED };
    const LockIcon = ticket(tmp3[13]).LockIcon;
    items4 = [closure_6(LockIcon, obj12), ];
    const obj13 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: string(mQma36) };
    const Text2 = ticket(tmp3[14]).Text;
    const intl2 = ticket(tmp3[15]).intl;
    string = intl2.string;
    const tmp21 = closure_7;
    const tmp23 = closure_6;
    if ("expired" === tmp4.type) {
      mQma36 = tmp2(tmp3[16]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[16]).mQma36;
    }
    items4[1] = tmp23(Text2, obj13);
    tmp21Result = tmp21(Stack2, obj11);
  }
  let handleDisabled = "info_only" === tmp4.type;
  const ActionSheet = ticket(tmp3[20]).ActionSheet;
  const tmp27 = closure_6;
  if (handleDisabled) {
    handleDisabled = null != coverURL;
  }
  return tmp27(ActionSheet, { startExpanded: true, handleDisabled, children: tmp21Result });
};
