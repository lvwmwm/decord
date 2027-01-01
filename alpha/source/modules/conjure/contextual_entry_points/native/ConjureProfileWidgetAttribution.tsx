// Module ID: 15655
// Function ID: 15656
// Name: ConjureProfileWidgetAttribution
// Dependencies: [19, 17, 5836, 5552, 7888, 21, 5398, 575, 5947, 7822, 11360, 9927, 14499, 5835, 5940, 11172, 1114, 11351, 4499, 13092, 11359, 2]
// Exports: default

// Module 15655 (ConjureProfileWidgetAttribution)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import Constants from "Constants" /* 7888 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11351 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 13092 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
const View = react_native.View;
const canRemixProject = ConjureProjectStore.canRemixProject;
const CARD_PADDING = Constants.CARD_PADDING;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const ConjureProfileWidgetAttribution_str = "ConjureProfileWidgetAttribution";
let createStyles = createStyles_mod;
let obj = { footer: obj2, stacked: { flexDirection: "column", alignItems: "stretch" }, creator: { flex: 1, minWidth: 0 }, originalCreator: obj3 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, marginHorizontal: -CARD_PADDING, marginBottom: -CARD_PADDING, marginTop: CARD_PADDING, paddingHorizontal: CARD_PADDING, paddingVertical: nativeDefault.space.PX_12, borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { marginTop: nativeDefault.space.PX_4 };
let closure_10 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/contextual_entry_points/native/ConjureProfileWidgetAttribution.tsx");

export default function ConjureProfileWidgetAttribution(application) {
  let closure_1;
  let creator;
  let editProject;
  let guildId;
  let id;
  let intl;
  let intl2;
  let items1;
  let items2;
  let obj10;
  let originalCreator;
  let project;
  let tmp21;
  let userId;
  ({ userId, guildId } = application);
  application = application.application;
  if (guildId === undefined) {
    guildId = null;
  }
  importDefault = undefined;
  editProject = undefined;
  project = undefined;
  const tmp = closure_10();
  let tmp2 = guildId;
  let tmp3 = editProject;
  let obj = guildId(editProject[8]);
  const fontScale = obj.useFontScale();
  importDefault = project.useContext(require("react"));
  const tmp6 = require("useCanShowConjureContextualEntryPoint")(null, ConjureProfileWidgetAttribution_str);
  const obj3 = guildId(editProject[11]);
  const tmp7 = tmp6 && obj3.useIsConjureMobileEnabled(tmp6, ConjureProfileWidgetAttribution_str);
  let tmp9 = null;
  const obj2 = project;
  const tmp5Result = require("useConjureAppCreator");
  if (tmp7) {
    tmp9 = application;
  }
  const tmp5ResultResult = tmp5Result(tmp9, null, tmp7);
  ({ creator, originalCreator, project, editProject } = tmp5ResultResult);
  let tmp11 = null;
  const isSettled = tmp5ResultResult.isSettled;
  if (null == editProject) {
    tmp11 = null;
    if (null != project) {
      tmp11 = null;
      if (canRemixProject(project)) {
        tmp11 = project;
      }
    }
  }
  project = tmp11;
  const callback = obj2.useCallback(() => {
    const obj = closure_1(editProject[13]);
    obj.hideActionSheet();
  }, []);
  if (tmp7) {
    let tmp15;
    if (null != editProject) {
      const obj4 = {
        size: "sm",
        variant: "secondary",
        grow: fontScale > 1.2,
        icon: closure_7(tmp2(tmp3[15]).MagicWandIcon, { size: "xs" }),
        text: intl2.string(tmp2(tmp3[16]).t.bt75uw),
        onPress() {
              openConjureProjectInBuilderDefault(editProject);
            }
      };
      const Button2 = tmp2(tmp3[14]).Button;
      intl2 = tmp2(tmp3[16]).intl;
      tmp15 = closure_7(Button2, obj4);
    } else {
      tmp15 = null;
      if (null != tmp11) {
        const obj5 = {
          size: "sm",
          variant: "primary",
          grow: fontScale > 1.2,
          text: intl.string(require("module_4499").XWgAfc),
          onPress() {
                  let fn;
                  const stack = ActionSheetStore.getStack();
                  const atResult = stack.at(-2);
                  let str = "replaceTopSheet";
                  const tmp2 = openConjureSharedProjectRemixSheetDefault;
                  const tmp3 = project;
                  const tmp4 = guildId;
                  if (1 === stack.length) {
                    str = "stack";
                  }
                  let obj = { stackingBehavior: str, closeParentSheet: fn };
                  if (null != atResult) {
                    fn = () => {
                      const obj = closure_2_1(editProject[13]);
                      return obj.hideActionSheet(atResult.key);
                    };
                  } else if (closure_1 != null) {
                    fn = closure_1.close;
                  }
                  tmp2(tmp3, tmp4, null, obj);
                }
        };
        const Button = tmp2(tmp3[14]).Button;
        intl = tmp2(tmp3[16]).intl;
        tmp15 = closure_7(Button, obj5);
      }
    }
    const items = [tmp.footer, ];
    const obj6 = { style: items, children: items2 };
    const tmp20 = fontScale > 1.2 && null != tmp15 && tmp.stacked;
    items[1] = tmp20;
    const obj7 = { style: tmp21, children: items1 };
    const obj8 = { creator, guildId, introGuildId: null, surface: "profile_widget", onClose: callback, showDivider: false, disableProfilePress: id === userId, showFallback: isSettled };
    id = undefined;
    tmp21 = fontScale <= 1.2 && tmp.creator;
    const tmp5Result2 = require("ConjureAppProfileCreator");
    if (creator != null) {
      id = creator.id;
    }
    items1 = [closure_7(tmp5Result2, obj8), ];
    let tmp22Result = null;
    if (null != creator) {
      tmp22Result = null;
      if (null != originalCreator) {
        const obj9 = { style: tmp.originalCreator, children: closure_7(tmp2(tmp3[20]).ConjureAppOriginalCreator, obj10) };
        obj10 = { originalCreator, guildId, onClose: callback, disableProfilePress: originalCreator.id === userId };
        tmp22Result = tmp22(tmp19, obj9);
      }
    }
    items1[1] = tmp22Result;
    items2 = [closure_8(View, obj7), tmp15];
    return closure_8(View, obj6);
  } else {
    return null;
  }
};
