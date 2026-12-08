// Module ID: 15055
// Function ID: 15056
// Name: ConjureAppProfileSheet
// Dependencies: [19, 17, 21, 5189, 575, 5620, 15054, 15056, 11820, 13808, 6648, 5710, 6766, 5711, 1113, 4340, 13810, 13815, 7655, 15057, 13834, 2]
// Exports: default

// Module 15055 (ConjureAppProfileSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5620 */;
import conjureSharedProjectSurfaces from "conjureSharedProjectSurfaces" /* 11820 */;
import ConjureAppProfileCreatorDefault from "ConjureAppProfileCreator" /* 13834 */;
import openConjureAppProfileSheet from "openConjureAppProfileSheet" /* 15054 */;
import useConjureProjectCreator from "useConjureProjectCreator" /* 15057 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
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
  const obj = useConjureProjectCreator;
  const creator = obj.useConjureProjectPeople(project).creator;
  let tmp2 = null;
  if (null != creator) {
    const obj2 = { creator, guildId, onClose: hideSheet };
    tmp2 = hasOwnProperty(ConjureAppProfileCreatorDefault, obj2);
  }
  return tmp2;
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { state: obj2, notice: { flexShrink: 1 } };
obj2 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_24 };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileSheet.tsx");

export default function ConjureAppProfileSheet(applicationId) {
  let Text;
  let application;
  let coverURL;
  let guildId;
  let intl;
  let items2;
  let mQma36;
  let obj4;
  let obj6;
  let onCoverError;
  let string;
  let ticket;
  let tmp24Result;
  let tmp24Result2;
  ({ guildId, ticket } = applicationId);
  let project;
  let project1;
  applicationId = applicationId.applicationId;
  const tmp = closure_7();
  const tmp4 = project(project1[7])(applicationId, ticket);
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
  ({ coverURL, onCoverError } = project(project1[9])(application));
  const type = tmp4.type;
  project(project1[9])(application);
  if ("loading" === type) {
    const obj2 = { style: tmp.state, children: closure_5(ticket(project1[10]).ActivityIndicator, {}) };
    tmp24Result2 = closure_5(View, obj2);
  } else {
    if ("unavailable" !== type) {
      if ("no_access" !== type) {
        if ("expired" !== type) {
          if ("info_only" === type) {
            const obj3 = { application: tmp4.application, coverURL, onCoverError, onClose: hideSheet, types: memo1, hasFullDescription: true, actions: closure_5(Text, obj4) };
            obj4 = { variant: "body-sm/normal", color: "text-muted", children: intl.string(project(project1[15])["2DSRxV"]) };
            const tmp2Result = project(project1[16]);
            Text = ticket(tmp3[13]).Text;
            intl = ticket(tmp3[14]).intl;
            tmp24Result2 = closure_5(tmp2Result, obj3);
          } else if ("ready" === type) {
            const obj5 = { application: tmp4.application, coverURL, onCoverError, onClose: hideSheet, types: memo1, hasFullDescription: true, actions: closure_5(project(project1[17]), obj6), footer: tmp24Result };
            obj6 = { remixProject: null, editProject: null, guildId, linkRemix: memo, onClose: hideSheet };
            tmp24Result = null;
            const tmp2Result2 = project(project1[16]);
            if (null != project) {
              const obj = { project, guildId };
              tmp24Result = tmp24(Creator, obj);
            }
            tmp24Result2 = tmp24(tmp2Result2, obj5);
          }
        }
      }
    }
    const obj7 = { direction: "horizontal", spacing: project(project1[4]).space.PX_8, align: "center", justify: "center", style: tmp.state, children: items2 };
    const Stack = ticket(tmp3[11]).Stack;
    const obj8 = { size: "sm", color: project(project1[4]).colors.TEXT_MUTED };
    const LockIcon = ticket(tmp3[12]).LockIcon;
    items2 = [closure_5(LockIcon, obj8), ];
    const obj9 = { variant: "body-sm/medium", color: "text-muted", style: tmp.notice, children: string(mQma36) };
    const Text2 = ticket(tmp3[13]).Text;
    const intl2 = ticket(tmp3[14]).intl;
    string = intl2.string;
    const tmp18 = closure_6;
    const tmp20 = closure_5;
    if ("expired" === tmp4.type) {
      mQma36 = tmp2(tmp3[15]).wahvH2;
    } else {
      mQma36 = tmp2(tmp3[15]).mQma36;
    }
    items2[1] = tmp20(Text2, obj9);
    tmp24Result2 = tmp18(Stack, obj7);
  }
  const obj10 = { startExpanded: true, handleDisabled: null != coverURL, children: tmp24Result2 };
  return closure_5(ticket(project1[18]).ActionSheet, obj10);
};
