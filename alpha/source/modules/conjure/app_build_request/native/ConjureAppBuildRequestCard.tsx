// Module ID: 19591
// Function ID: 19592
// Name: ConjureAppBuildRequestCard
// Dependencies: [32, 19, 17, 21, 5310, 575, 19427, 1114, 4451, 19297, 5831, 8178, 7011, 7018, 6927, 5740, 19592, 7525, 5830, 10965, 6901, 12635, 5845, 2]
// Exports: default

// Module 19591 (ConjureAppBuildRequestCard)
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import Text_Text from "Text/Text" /* 5831 */;
import AppsIcon2 from "AppsIcon" /* 6901 */;
import ConjureProjectIconDefault from "ConjureProjectIcon" /* 10965 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19427 */;
import ConjureAppBuildRequestProjectsSheetDefault from "ConjureAppBuildRequestProjectsSheet" /* 19592 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let size;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ Keyboard: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, header: obj3, heading: { flex: 1 }, targets: obj4, targetChip: obj5, iconPlaceholder: size, footer: obj6, footerRightOnly: { justifyContent: "flex-end" } };
obj2 = { marginTop: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, paddingHorizontal: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size = { alignItems: "center", justifyContent: "center", width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj6 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/app_build_request/native/ConjureAppBuildRequestCard.tsx");

export default function ConjureAppBuildRequestCard(arg0) {
  let TableRow;
  let _undefined;
  let c3;
  let canSend;
  let failed;
  let intl2;
  let intl4;
  let intl5;
  let items;
  let items1;
  let items3;
  let items4;
  let items6;
  let obj5;
  let obj9;
  let onDismiss;
  let onSent;
  let projectId;
  let request;
  let stringResult2;
  let targetChip;
  let targets1;
  let title;
  let tmp21;
  let tmp2Result6;
  let tmp2Result7;
  let tmp2Result9;
  ({ projectId, request, onSent, onInputFocusChange: require } = arg0);
  let conjureAppBuildRequestForm;
  _slicedToArray = undefined;
  react = undefined;
  ({ canSend, onDismiss } = arg0);
  const tmp = closure_10();
  importDefault = tmp;
  let tmp2 = require;
  let tmp3 = conjureAppBuildRequestForm;
  let obj = require("ConjureAppBuildRequest");
  conjureAppBuildRequestForm = obj.useConjureAppBuildRequestForm(projectId, request, canSend, onDismiss, onSent);
  let tmp5 = conjureAppBuildRequestForm.targets.length > 0;
  if (tmp5) {
    const str = conjureAppBuildRequestForm.prompt;
    tmp5 = "" !== str.trim();
  }
  if (tmp5) {
    tmp5 = null == onSent;
  }
  [failed, c3] = _slicedToArray(react.useState(!tmp5), 2);
  const tmp8 = _slicedToArray(react.useState(!tmp5), 2);
  if (!failed) {
    failed = tmp7;
  }
  if (!failed) {
    failed = conjureAppBuildRequestForm.failed;
  }
  let publishAfterUpdate = conjureAppBuildRequestForm.canPublishTargets;
  let tmp9 = conjureAppBuildRequestForm.driftTargets.length > 0;
  if (publishAfterUpdate) {
    publishAfterUpdate = conjureAppBuildRequestForm.publishAfterUpdate;
  }
  const intl = tmp2(tmp3[7]).intl;
  const stringResult = intl.string(require("module_4451")["29gr8j"]);
  react = stringResult;
  if (failed) {
    let summary;
    let tmp14Result;
    let tmp14Result2;
    if (0 === conjureAppBuildRequestForm.targets.length) {
      summary = request.summary;
    }
    let result = null;
    if (null == onSent) {
      const tmp2Result = tmp2(tmp3[6]);
      result = tmp2Result.appBuildRequestPreviewNote(conjureAppBuildRequestForm.targets);
    }
    let obj2 = { style: tmp.card, holdsKeyboard: true, children: items1 };
    let obj3 = { style: tmp.header, children: items };
    let obj4 = { style: tmp.heading, children: closure_7(tmp2(tmp3[10]).Text, obj5) };
    obj5 = { variant: "body-md/semibold", color: "text-strong", accessibilityRole: "header", children: summary };
    const tmp10Result = require("ConjureNativeCardSurface");
    items = [closure_7(closure_6, obj4), ];
    const obj6 = { variant: "tertiary", size: "sm", icon: closure_7(tmp2(tmp3[12]).XSmallIcon, { size: "sm" }), onPress: conjureAppBuildRequestForm.dismiss, accessibilityLabel: intl2.string(require("module_4451").KQUuAZ) };
    const IconButton = tmp2(tmp3[11]).IconButton;
    intl2 = tmp2(tmp3[7]).intl;
    items[1] = closure_7(IconButton, obj6);
    items1 = [closure_8(closure_6, obj3), , , ];
    if (failed) {
      let tmp17Result;
      const tmp19 = closure_9;
      if (0 === conjureAppBuildRequestForm.projects.length) {
        const obj7 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(require("module_4451").TbbzW5) };
        const Text = tmp2(tmp3[10]).Text;
        intl4 = tmp2(tmp3[7]).intl;
        tmp17Result = tmp17(Text, obj7);
      } else {
        let stringResult1;
        const obj8 = { title: stringResult, hasIcons: false, children: closure_7(TableRow, obj9) };
        const TableRowGroup = tmp2(tmp3[13]).TableRowGroup;
        TableRow = tmp2(tmp3[14]).TableRow;
        if (0 === conjureAppBuildRequestForm.targets.length) {
          const intl3 = tmp2(tmp3[7]).intl;
          stringResult1 = intl3.string(tmp10(tmp3[8]).twlOb6);
        } else {
          const targets = conjureAppBuildRequestForm.targets;
          const mapped = targets.map((name) => name.name);
          stringResult1 = mapped.join(", ");
        }
        obj9 = {
          label: stringResult1,
          subLabel: tmp21,
          arrow: true,
          disabled: conjureAppBuildRequestForm.sending,
          onPress: function openSheet() {
                  let obj2;
                  let tmp3;
                  hasOwnProperty.dismiss();
                  const obj = { content: metroImportDefault(tmp3, obj2), key: "ConjureAppBuildRequestProjectSheet", stackingBehavior: "stack" };
                  const showActionSheet = ActionSheetActionCreators.showActionSheet;
                  obj2 = { title, projects: conjureAppBuildRequestForm.projects, initialIds: conjureAppBuildRequestForm.targetIds, maxSelected: ConjureAppBuildRequest.CONJURE_APP_BUILD_MAX_TARGETS, onChange: conjureAppBuildRequestForm.setTargetIds };
                  ActionSheetActionCreators;
                  tmp3 = ConjureAppBuildRequestProjectsSheetDefault;
                  showActionSheet(obj);
                }
        };
        tmp21 = undefined;
        if (1 === conjureAppBuildRequestForm.targets.length) {
          const serverName = conjureAppBuildRequestForm.targets[0].serverName;
          tmp21 = serverName;
        }
        tmp17Result = tmp17(TableRowGroup, obj8);
      }
      const items2 = [tmp17Result, ];
      const obj10 = {
        label: intl5.string(require("module_4451").XZNsDA),
        value: null,
        onChange: null,
        maxLength: tmp2(tmp3[6]).CONJURE_APP_BUILD_PROMPT_MAX_LENGTH,
        disabled: conjureAppBuildRequestForm.sending,
        onFocus() {
              let tmpResult;
              if (require != null) {
                tmpResult = tmp(true);
              }
              return tmpResult;
            },
        onBlur() {
              let tmpResult;
              if (require != null) {
                tmpResult = tmp(false);
              }
              return tmpResult;
            },
        errorMessage: stringResult2
      };
      const TextArea = tmp2(tmp3[17]).TextArea;
      intl5 = tmp2(tmp3[7]).intl;
      ({ prompt: obj15.value, setPrompt: obj15.onChange } = conjureAppBuildRequestForm);
      stringResult2 = undefined;
      if (conjureAppBuildRequestForm.failed) {
        const intl6 = tmp2(tmp3[7]).intl;
        stringResult2 = intl6.string(tmp10(tmp3[8]).kMZz8G);
      }
      const obj11 = { children: items2 };
      items2[1] = closure_7(TextArea, obj10);
      tmp14Result = tmp14(tmp19, obj11);
    } else {
      const obj12 = { spacing: require("native").space.PX_8, children: items3 };
      const Stack = tmp2(tmp3[18]).Stack;
      const obj13 = {
        style: tmp.targets,
        children: targets1.map((children) => {
              let AppsIcon;
              let items;
              let obj4;
              let tmp5;
              let tmp9;
              const obj = { style: targetChip.targetChip, children: items };
              const tmp2 = metroImportAll;
              if (null != conjureAppBuildRequestForm.targetProjects[children.projectId]) {
                const obj2 = { project: conjureAppBuildRequestForm.targetProjects[children.projectId], size: "header" };
                tmp9 = metroImportDefault(ConjureProjectIconDefault, obj2);
                tmp5 = metroImportDefault;
              } else {
                tmp5 = metroImportDefault;
                const obj3 = { style: tmp4.iconPlaceholder, children: metroImportDefault(AppsIcon, obj4) };
                obj4 = { size: "xxs", color: nativeDefault.colors.INTERACTIVE_ICON_DEFAULT };
                AppsIcon = AppsIcon2.AppsIcon;
                tmp9 = metroImportDefault(tmp3, obj3);
              }
              items = [tmp9, ];
              const obj5 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 1, children: children.name };
              items[1] = tmp5(Text_Text.Text, obj5);
              return tmp2(metroRequire, obj, children.projectId);
            })
      };
      targets1 = conjureAppBuildRequestForm.targets;
      items3 = [closure_7(closure_6, obj13), ];
      const obj14 = { variant: "body-sm/normal", color: "text-default", children: request.summary };
      items3[1] = closure_7(tmp2(tmp3[10]).Text, obj14);
      tmp14Result = tmp14(Stack, obj12);
    }
    items1[1] = tmp14Result;
    if (tmp9) {
      let tmp17Result3;
      const obj16 = { spacing: require("native").space.PX_4, children: items4 };
      const Stack2 = tmp2(tmp3[18]).Stack;
      const obj17 = {
        label: tmp2Result6.appBuildRequestPublishLabel(conjureAppBuildRequestForm.driftTargets),
        checked: conjureAppBuildRequestForm.publishAfterUpdate,
        onToggle(arg0) {
              const obj = conjureAppBuildRequestForm;
              if (!conjureAppBuildRequestForm.sending) {
                const result = obj.setPublishAfterUpdate(arg0);
              }
            }
      };
      const Checkbox = tmp2(tmp3[21]).Checkbox;
      tmp2Result6 = tmp2(tmp3[6]);
      items4 = [closure_7(Checkbox, obj17), ];
      if (publishAfterUpdate) {
        const obj18 = { variant: "body-xs/normal", color: "text-feedback-warning", children: tmp2Result7.appBuildRequestPublishWarning(conjureAppBuildRequestForm.driftTargets) };
        const Text2 = tmp2(tmp3[10]).Text;
        tmp2Result7 = tmp2(tmp3[6]);
        tmp17Result3 = tmp17(Text2, obj18);
      } else {
        tmp17Result3 = null;
        if (null != result) {
          const obj19 = { variant: "body-xs/normal", color: "text-muted", children: result };
          tmp17Result3 = tmp17(tmp2(tmp3[10]).Text, obj19);
        }
      }
      items4[1] = tmp17Result3;
      tmp14Result2 = tmp14(Stack2, obj16);
    } else {
      tmp14Result2 = null;
      if (!conjureAppBuildRequestForm.canPublishTargets) {
        tmp14Result2 = null;
        if (!failed) {
          tmp14Result2 = null;
          if (null != result) {
            const obj20 = { variant: "body-xs/normal", color: "text-muted", children: result };
            tmp14Result2 = tmp17(tmp2(tmp3[10]).Text, obj20);
          }
        }
      }
    }
    items1[2] = tmp14Result2;
    const items5 = [tmp.footer, ];
    let footerRightOnly = tmp7;
    if (!tmp5) {
      footerRightOnly = tmp.footerRightOnly;
    }
    const obj21 = { style: items5, children: items6 };
    items5[1] = footerRightOnly;
    let tmp17Result4 = null;
    if (tmp5) {
      let stringResult3;
      const Button = tmp2(tmp3[22]).Button;
      if (failed) {
        const intl7 = tmp2(tmp3[7]).intl;
        stringResult3 = intl7.string(tmp10(tmp3[8])["h/6q4B"]);
      } else {
        const tmp2Result8 = tmp2(tmp3[6]);
        stringResult3 = tmp2Result8.appBuildRequestSeeMessageLabel(conjureAppBuildRequestForm.targets);
      }
      const obj22 = {
        variant: "tertiary",
        size: "sm",
        text: stringResult3,
        disabled: conjureAppBuildRequestForm.sending,
        onPress() {
              return _undefined((arg0) => !arg0);
            }
      };
      tmp17Result4 = tmp17(Button, obj22);
    }
    items6 = [tmp17Result4, ];
    const obj23 = { variant: "primary", size: "sm", text: tmp2Result9.appBuildRequestSubmitLabel(conjureAppBuildRequestForm.targets), disabled: !conjureAppBuildRequestForm.canSubmit, loading: null, onPress: null };
    const Button2 = tmp2(tmp3[22]).Button;
    ({ sending: obj27.loading, submit: obj27.onPress } = conjureAppBuildRequestForm);
    tmp2Result9 = tmp2(tmp3[6]);
    items6[1] = closure_7(Button2, obj23);
    items1[3] = closure_8(closure_6, obj21);
    return closure_8(tmp10Result, obj2);
  }
  const tmp2Result10 = tmp2(tmp3[6]);
  summary = tmp2Result10.appBuildRequestTitle(conjureAppBuildRequestForm.targets, request.summary);
};
