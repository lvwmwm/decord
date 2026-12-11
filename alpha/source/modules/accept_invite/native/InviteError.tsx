// Module ID: 13779
// Function ID: 13780
// Name: InviteError
// Dependencies: [19, 17, 1071, 21, 5242, 575, 1113, 13780, 5251, 5761, 5762, 5776, 5249, 6050, 13781, 13782, 5958, 1416, 1188, 13783, 6707, 2195, 2]
// Exports: RetryableInviteError, default

// Module 13779 (InviteError)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import shared from "shared" /* 5249 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5251 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import FastImageDefault from "FastImage" /* 5958 */;
import useThemeDefault from "useTheme" /* 6050 */;
import GuildIcon from "GuildIcon" /* 6707 */;
import InviteErrorUtils from "InviteErrorUtils" /* 13780 */;
import AssetRegistryDefault from "AssetRegistry" /* 13783 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
let _require;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let size;
function InviteErrorBase(invite) {
  let closure_129_0;
  let intl4;
  let inviteError;
  let stringResult;
  let title;
  ({ onPressClose: closure_129_0, inviteError } = invite);
  invite = invite.invite;
  const tmp = closure_11();
  const obj = shared;
  let code;
  const tmp4Result = importDefault(obj.isThemeDark(useThemeDefault()) ? 13781 : 13782);
  const getDescriptiveInviteError = InviteErrorUtils.getDescriptiveInviteError;
  InviteErrorUtils;
  if (inviteError != null) {
    code = inviteError.code;
  }
  const descriptiveInviteError = getDescriptiveInviteError(code);
  if (invite.state === metroImportDefault.BANNED) {
    const intl2 = tmp2(1113).intl;
    stringResult = intl2.string(tmp2(1113).t["GzD/aa"]);
  } else {
    stringResult = undefined;
    if (descriptiveInviteError != null) {
      stringResult = descriptiveInviteError.description;
    }
    if (stringResult == null) {
      const intl = tmp2(1113).intl;
      stringResult = intl.string(tmp2(1113).t.FWkU6P);
    }
  }
  const items = [, , , ];
  const obj2 = { style: tmp.expiredImage, source: tmp4Result };
  items[0] = metroImportAll(FastImageDefault, obj2);
  const obj3 = { style: tmp.expiredTitle, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: title };
  title = undefined;
  const Text = tmp2(5762).Text;
  const tmp10 = React4;
  const tmp11 = authStore;
  if (descriptiveInviteError != null) {
    title = descriptiveInviteError.title;
  }
  if (title == null) {
    const intl3 = tmp2(1113).intl;
    title = intl3.string(tmp2(1113).t.u9zxnX);
  }
  function handlePressClose() {
    closure_1_0();
  }
  const obj4 = { children: items };
  items[1] = metroImportAll(Text, obj3);
  const obj5 = { style: tmp.expiredBody, variant: "body-sm/medium", color: "text-default", children: stringResult };
  items[2] = metroImportAll(Text_Text.Text, obj5);
  const obj6 = { variant: "primary", size: "lg", text: intl4.string(intl5.t.wcqOoF), onPress: handlePressClose };
  const Button = tmp2(5776).Button;
  intl4 = tmp2(1113).intl;
  items[3] = metroImportAll(Button, obj6);
  return tmp10(tmp11, obj4);
}
function InviteDisabledError(onPressClose) {
  let RXSeLl;
  let format;
  let intl;
  let intl3;
  let items;
  let items1;
  let obj10;
  let obj11;
  onPressClose = onPressClose.onPressClose;
  const invite = onPressClose.invite;
  const tmp = closure_11();
  const guild = invite.guild;
  if (null == guild) {
    return null;
  } else {
    function handlePressClose() {
      onPressClose();
    }
    const obj3 = { id: null, icon: null, size: 64, canAnimate: false };
    ({ id: obj2.id, icon: obj2.icon } = guild);
    const obj4 = { children: items1 };
    const obj5 = { style: tmp.disabledView, children: items };
    const obj = AvatarUtilsDefault;
    const guildIconURL = obj.getGuildIconURL(obj3);
    const obj6 = { style: tmp.disabledPauseIcon, source: AssetRegistryDefault };
    const Icon = native.Icon;
    items = [metroImportAll(Icon, obj6), ];
    const obj7 = { style: tmp.guildIcon, icon: guildIconURL, size: GuildIcon.GuildIconSizes.XLARGE };
    const tmp10 = GuildIconDefault;
    items[1] = metroImportAll(tmp10, obj7);
    items1 = [React4(View, obj5), , , ];
    const obj8 = { style: tmp.disabledTitle, variant: "heading-xl/semibold", color: "text-feedback-critical", children: intl.string(intl5.t.jlLX2Z) };
    const Text = Text_Text.Text;
    intl = intl5.intl;
    items1[1] = metroImportAll(Text, obj8);
    const obj9 = { style: tmp.disabledBody, variant: "body-md/normal", color: "text-default", children: format(RXSeLl, obj11) };
    const Text2 = Text_Text.Text;
    const intl2 = intl5.intl;
    format = intl2.format;
    obj11 = { articleLink: obj10.getArticleURL(metroRequire.INVITE_DISABLED) };
    RXSeLl = intl5.t.RXSeLl;
    obj10 = HelpdeskUtilsDefault;
    items1[2] = metroImportAll(Text2, obj9);
    const obj20 = { variant: "primary", size: "lg", text: intl3.string(intl5.t["yD/zkn"]), onPress: handlePressClose };
    const Button = components_Button_Button.Button;
    intl3 = intl5.intl;
    items1[3] = metroImportAll(Button, obj20);
    return React4(authStore, obj4);
  }
}
const View = react_native.View;
({ AbortCodes: hasOwnProperty, HelpdeskArticles: metroRequire, InviteStates: metroImportDefault } = Constants);
({ jsx: metroImportAll, jsxs: c9, Fragment: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { retryText: { textAlign: "center" }, expiredImage: { marginTop: 32, marginBottom: 32 }, expiredTitle: { marginBottom: 8, backgroundColor: "transparent", textAlign: "center" }, expiredBody: { backgroundColor: "transparent", marginBottom: 24 }, disabledView: { justifyContent: "center", alignItems: "center" }, disabledPauseIcon: size, guildIcon: obj2, disabledTitle: { marginTop: 16, marginBottom: 8, textAlign: "center" }, disabledBody: { textAlign: "center", marginBottom: 16 } };
size = { position: "absolute", alignSelf: "center", tintColor: nativeDefault.colors.WHITE, width: 42, height: 42 };
createStyles = createStyles.createStyles;
obj2 = { borderRadius: nativeDefault.radii.lg, opacity: 0.2, zIndex: -999 };
let closure_11 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/accept_invite/native/InviteError.tsx");

export default function InviteError(inviteError) {
  let tmp7;
  inviteError = inviteError.inviteError;
  if (null == inviteError) {
    const obj2 = {};
    const merged = Object.assign(inviteError);
    tmp7 = metroImportAll(InviteErrorBase, obj2);
  } else if (inviteError.code === hasOwnProperty.INVITES_DISABLED) {
    const obj3 = {};
    const merged1 = Object.assign(inviteError);
    tmp7 = metroImportAll(InviteDisabledError, obj3);
  } else {
    const obj = {};
    const merged2 = Object.assign(inviteError);
    tmp7 = metroImportAll(InviteErrorBase, obj);
  }
  return tmp7;
};
export function RetryableInviteError(arg0) {
  let c0;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let onPressClose;
  let onPressRetry;
  _require = undefined;
  ({ onPressRetry, onPressClose } = arg0);
  const tmp = closure_11();
  const intl = require("intl").intl;
  const stringResult = intl.string(require("intl").t.dDZRdy);
  _require = stringResult;
  const obj = require("InviteErrorUtils");
  const description = obj.getInviteModalError(true).description;
  const items = [stringResult, description];
  const effect = react.useEffect(() => {
    const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce("" + c0 + "\n" + description);
  }, items);
  const obj2 = { spacing: description(575).space.PX_16, children: items1 };
  const Stack = require("Stack/Stack").Stack;
  items1 = [, , ];
  const obj3 = { style: tmp.retryText, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: stringResult };
  items1[0] = closure_8(require("Text/Text").Heading, obj3);
  const obj4 = { style: tmp.retryText, variant: "body-sm/medium", color: "text-default", children: description };
  items1[1] = closure_8(require("Text/Text").Text, obj4);
  const obj5 = { spacing: description(575).space.PX_8, children: items2 };
  const Stack2 = require("Stack/Stack").Stack;
  const obj6 = { variant: "primary", size: "lg", text: intl2.string(require("intl").t["7NqTJn"]), onPress: onPressRetry };
  const Button = require("components/Button/Button").Button;
  intl2 = require("intl").intl;
  items2 = [closure_8(Button, obj6), ];
  const obj7 = { variant: "secondary", size: "lg", text: intl3.string(require("intl").t.wcqOoF), onPress: onPressClose };
  const Button2 = require("components/Button/Button").Button;
  intl3 = require("intl").intl;
  items2[1] = closure_8(Button2, obj7);
  items1[2] = closure_9(Stack2, obj5);
  return closure_9(Stack, obj2);
}
