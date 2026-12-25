// Module ID: 16212
// Function ID: 16213
// Name: ConjureBotProfileFooter
// Dependencies: [32, 19, 17, 5835, 21, 5398, 575, 1383, 5963, 5834, 1637, 7821, 5431, 8985, 15226, 5946, 16213, 5939, 1114, 11327, 4499, 12877, 16215, 12881, 9364, 2]
// Exports: default

// Module 16212 (ConjureBotProfileFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11327 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 12877 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportAll;
let metroImportDefault;
let tmp3;
const useScaledTextLineHeight = tmp3(5963);
function closeProfile() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
}
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((arg0, backgroundColor, fontScale) => {
  let bound;
  let maxResult;
  let obj5;
  const obj = { backgroundColor, borderTopColor: "transparent", borderTopWidth: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: bound };
  const obj2 = PlatformUtils;
  if (obj2.isIOS()) {
    const _Math = Math;
    bound = Math.max(arg0, tmp(575).space.PX_4);
  } else {
    bound = arg0 + tmp(575).space.PX_4;
  }
  const obj3 = { footer: obj, inline: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, creator: obj5, inlineCreator: { flex: 1 } };
  obj5 = { minHeight: maxResult + 2 * nativeDefault.space.PX_12 };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 });
  const PX_24 = tmp(575).space.PX_24;
  const tmp3Result = useScaledTextLineHeight;
  maxResult = max(PX_24, tmp3Result.scaleTextLineHeight("body-sm/normal", fontScale));
  return obj3;
});
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx");

export default function ConjureBotProfileFooter(guildId) {
  let close;
  let creator;
  let editProject;
  let intl;
  let intl2;
  let items3;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp18Result;
  guildId = guildId.guildId;
  importDefault = undefined;
  editProject = undefined;
  let remixProject;
  let tmp2 = editProject;
  const application = guildId.application;
  const bottom = require("useSafeAreaInsets")().bottom;
  importDefault = react.useContext(require("react"));
  let tmp3 = guildId;
  let obj = guildId(editProject[12]);
  const themeContext = obj.useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  const obj2 = guildId(editProject[13]);
  const gradientFallbackBackground = obj2.useUserProfileColors({ theme, primaryColor, secondaryColor }).gradientFallbackBackground;
  guildId(editProject[14]);
  let tmp7 = gradientFallbackBackground;
  if (null != primaryColor) {
    tmp7 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp7 = tmp6;
    }
  }
  const tmp3Result = tmp3(tmp2[15]);
  const fontScale = tmp3Result.useFontScale();
  const tmp9 = closure_9(bottom, tmp7, fontScale);
  const tmp10 = require("useConjureBotProfileFooter")(application, guildId);
  if (null == tmp10) {
    return null;
  } else {
    let tmp15Result;
    ({ creator, editProject } = tmp10);
    remixProject = tmp10.remixProject;
    let inlineCreator = fontScale <= 1.2 && null != editProject !== (null != remixProject);
    let tmp11 = null;
    if (null != editProject) {
      const obj3 = {
        variant: "secondary-overlay",
        grow: !inlineCreator,
        text: intl.string(tmp3(tmp2[18]).t.bt75uw),
        onPress() {
              openConjureProjectInBuilderDefault(editProject);
            }
      };
      const Button = tmp3(tmp2[17]).Button;
      intl = tmp3(tmp2[18]).intl;
      tmp11 = closure_7(Button, obj3);
    }
    let tmp13 = null;
    if (null != remixProject) {
      const obj4 = {
        variant: "secondary-overlay",
        grow: !inlineCreator,
        text: intl2.string(require("module_4499").XWgAfc),
        onPress() {
              let fn;
              const stack = ActionSheetStore.getStack();
              const atResult = stack.at(-2);
              let str = "replaceTopSheet";
              const tmp2 = openConjureSharedProjectRemixSheetDefault;
              const tmp3 = remixProject;
              const tmp4 = guildId;
              if (1 === stack.length) {
                str = "stack";
              }
              let obj = { stackingBehavior: str, closeParentSheet: fn };
              if (null != atResult) {
                fn = () => {
                  const obj = close(editProject[9]);
                  return obj.hideActionSheet(atResult.key);
                };
              } else if (close != null) {
                fn = close.close;
              }
              tmp2(tmp3, tmp4, null, obj);
            }
      };
      const Button2 = tmp3(tmp2[17]).Button;
      intl2 = tmp3(tmp2[18]).intl;
      tmp13 = closure_7(Button2, obj4);
    }
    const items = [tmp9.footer, ];
    const obj5 = { style: items, children: null };
    const tmp17 = inlineCreator && tmp9.inline;
    items[1] = tmp17;
    const obj6 = { backgroundColor: tmp7 };
    const items1 = [closure_7(tmp3(tmp2[22]).ConjureProfileGlow, obj6), , ];
    const items2 = [tmp9.creator, ];
    if (inlineCreator) {
      inlineCreator = tmp9.inlineCreator;
    }
    const obj7 = { style: items2, children: tmp18Result };
    items2[1] = inlineCreator;
    tmp18Result = null != creator;
    if (tmp18Result) {
      const obj8 = { creator, guildId, onClose: closeProfile, showDivider: false };
      tmp18Result = tmp18(tmp(tmp2[23]), obj8);
    }
    items1[1] = closure_7(View, obj7);
    if (null != tmp11) {
      if (null != tmp13) {
        const obj9 = { children: items3 };
        items3 = [tmp11, tmp13];
        tmp15Result = tmp15(tmp3(tmp2[24]).TwinButtons, obj9);
      }
      items1[2] = tmp15Result;
      obj5.children = items1;
      return closure_8(View, obj5);
    }
    tmp15Result = tmp11;
    if (tmp11 == null) {
      tmp15Result = tmp13;
    }
  }
};
