// Module ID: 16360
// Function ID: 16361
// Name: ConjureBotProfileFooter
// Dependencies: [32, 19, 17, 5836, 21, 5398, 575, 1383, 5964, 5835, 1637, 7822, 5431, 8983, 15390, 5947, 16361, 5940, 11170, 1114, 11348, 4499, 13081, 11355, 2]
// Exports: default

// Module 16360 (ConjureBotProfileFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11348 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 13081 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5836 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportAll;
let metroImportDefault;
let tmp3;
const useScaledTextLineHeight = tmp3(5964);
function closeProfile() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
}
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles((arg0, backgroundColor, fontScale) => {
  let PX_32;
  let bound;
  let max;
  let obj5;
  let tmp3Result;
  const obj = { backgroundColor, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, borderTopWidth: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, paddingBottom: bound };
  const obj2 = PlatformUtils;
  if (obj2.isIOS()) {
    const _Math = Math;
    bound = Math.max(arg0, tmp(575).space.PX_12);
  } else {
    bound = arg0 + tmp(575).space.PX_12;
  }
  const obj3 = { footer: obj, inline: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, creator: obj5, inlineCreator: { flex: 1, minWidth: 0 } };
  obj5 = { minHeight: max(PX_32, 2 * tmp3Result.scaleTextLineHeight("body-xs/normal", fontScale)), justifyContent: "center" };
  max = Math.max;
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 });
  PX_32 = tmp(575).space.PX_32;
  tmp3Result = useScaledTextLineHeight;
  return obj3;
});
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx");

export default function ConjureBotProfileFooter(guildId) {
  let close;
  let creator;
  let editProject;
  let intl;
  let intl2;
  let items2;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp16Result;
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
    let tmp11;
    ({ creator, editProject } = tmp10);
    remixProject = tmp10.remixProject;
    if (null != editProject) {
      const obj3 = {
        size: "sm",
        variant: "secondary",
        grow: fontScale > 1.2,
        icon: closure_7(tmp3(tmp2[18]).MagicWandIcon, { size: "xs" }),
        text: intl2.string(tmp3(tmp2[19]).t.bt75uw),
        onPress() {
              openConjureProjectInBuilderDefault(editProject);
            }
      };
      const Button2 = tmp3(tmp2[17]).Button;
      intl2 = tmp3(tmp2[19]).intl;
      tmp11 = closure_7(Button2, obj3);
    } else {
      tmp11 = null;
      if (null != remixProject) {
        const obj4 = {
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
        const Button = tmp3(tmp2[17]).Button;
        intl = tmp3(tmp2[19]).intl;
        tmp11 = closure_7(Button, obj4);
      }
    }
    let inlineCreator = fontScale <= 1.2 && null != tmp11;
    const items = [tmp9.footer, ];
    let inline = inlineCreator;
    const tmp14 = closure_8;
    if (inlineCreator) {
      inline = tmp9.inline;
    }
    const obj5 = { style: items, children: items2 };
    items[1] = inline;
    const items1 = [tmp9.creator, ];
    if (inlineCreator) {
      inlineCreator = tmp9.inlineCreator;
    }
    const obj6 = { style: items1, children: tmp16Result };
    items1[1] = inlineCreator;
    tmp16Result = null != creator;
    if (tmp16Result) {
      const obj7 = { creator, guildId, surface: "bot", onClose: closeProfile, showDivider: false };
      tmp16Result = tmp16(tmp(tmp2[23]), obj7);
    }
    items2 = [closure_7(View, obj6), tmp11];
    return tmp14(View, obj5);
  }
};
