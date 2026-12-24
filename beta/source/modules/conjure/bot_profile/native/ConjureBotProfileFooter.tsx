// Module ID: 16199
// Function ID: 16200
// Name: ConjureBotProfileFooter
// Dependencies: [32, 19, 17, 21, 5396, 575, 5961, 5832, 1637, 5429, 8981, 15214, 5944, 16200, 5937, 1114, 11322, 4497, 12867, 16202, 12871, 9359, 2]
// Exports: default

// Module 16199 (ConjureBotProfileFooter)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5961 */;
import openConjureProjectInBuilderDefault from "openConjureProjectInBuilder" /* 11322 */;
import openConjureSharedProjectRemixSheetDefault from "openConjureSharedProjectRemixSheet" /* 12867 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
function closeProfile() {
  const obj = ActionSheetActionCreatorsDefault;
  obj.hideActionSheet();
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = createStyles.createStyles((arg0, backgroundColor, fontScale) => {
  let maxResult;
  let obj4;
  const obj = { footer: { backgroundColor, borderTopColor: "transparent", borderTopWidth: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_4 }, inline: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, creator: obj4, inlineCreator: { flex: 1 } };
  ({ backgroundColor, borderTopColor: "transparent", borderTopWidth: 1, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_4 });
  obj4 = { minHeight: maxResult + 2 * nativeDefault.space.PX_12 };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 });
  const PX_24 = nativeDefault.space.PX_24;
  const obj5 = useScaledTextLineHeight;
  maxResult = max(PX_24, obj5.scaleTextLineHeight("body-sm/normal", fontScale));
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/bot_profile/native/ConjureBotProfileFooter.tsx");

export default function ConjureBotProfileFooter(guildId) {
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
  editProject = undefined;
  let remixProject;
  const application = guildId.application;
  const bottom = editProject(remixProject[8])().bottom;
  let obj = guildId(remixProject[9]);
  const themeContext = obj.useThemeContext();
  ({ primaryColor, secondaryColor, theme } = themeContext);
  const obj2 = guildId(remixProject[10]);
  const gradientFallbackBackground = obj2.useUserProfileColors({ theme, primaryColor, secondaryColor }).gradientFallbackBackground;
  guildId(remixProject[11]);
  let tmp7 = gradientFallbackBackground;
  if (null != primaryColor) {
    tmp7 = gradientFallbackBackground;
    if (null != secondaryColor) {
      tmp7 = tmp6;
    }
  }
  const tmp3Result = guildId(remixProject[12]);
  const fontScale = tmp3Result.useFontScale();
  const tmp9 = closure_7(bottom, tmp7, fontScale);
  const tmp10 = editProject(remixProject[13])(application, guildId);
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
        text: intl.string(guildId(remixProject[15]).t.bt75uw),
        onPress() {
              openConjureProjectInBuilderDefault(editProject);
            }
      };
      const Button = tmp3(tmp2[14]).Button;
      intl = tmp3(tmp2[15]).intl;
      tmp11 = closure_5(Button, obj3);
    }
    let tmp13 = null;
    if (null != remixProject) {
      const obj4 = {
        variant: "secondary-overlay",
        grow: !inlineCreator,
        text: intl2.string(editProject(remixProject[17]).XWgAfc),
        onPress() {
              const obj = ActionSheetActionCreatorsDefault;
              obj.hideActionSheet();
              openConjureSharedProjectRemixSheetDefault(remixProject, guildId);
            }
      };
      const Button2 = tmp3(tmp2[14]).Button;
      intl2 = tmp3(tmp2[15]).intl;
      tmp13 = closure_5(Button2, obj4);
    }
    const items = [tmp9.footer, ];
    const obj5 = { style: items, children: null };
    const tmp17 = inlineCreator && tmp9.inline;
    items[1] = tmp17;
    const obj6 = { backgroundColor: tmp7 };
    const items1 = [closure_5(guildId(tmp2[19]).ConjureProfileGlow, obj6), , ];
    const items2 = [tmp9.creator, ];
    if (inlineCreator) {
      inlineCreator = tmp9.inlineCreator;
    }
    const obj7 = { style: items2, children: tmp18Result };
    items2[1] = inlineCreator;
    tmp18Result = null != creator;
    if (tmp18Result) {
      const obj8 = { creator, guildId, onClose: closeProfile, showDivider: false };
      tmp18Result = tmp18(tmp(tmp2[20]), obj8);
    }
    items1[1] = closure_5(View, obj7);
    if (null != tmp11) {
      if (null != tmp13) {
        const obj9 = { children: items3 };
        items3 = [tmp11, tmp13];
        tmp15Result = tmp15(tmp3(tmp2[21]).TwinButtons, obj9);
      }
      items1[2] = tmp15Result;
      obj5.children = items1;
      return closure_6(View, obj5);
    }
    tmp15Result = tmp11;
    if (tmp11 == null) {
      tmp15Result = tmp13;
    }
  }
};
