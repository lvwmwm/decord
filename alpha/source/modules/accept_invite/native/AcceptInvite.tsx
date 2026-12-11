// Module ID: 13774
// Function ID: 13775
// Name: AcceptInvite
// Dependencies: [19, 17, 1071, 21, 5242, 575, 1659, 6858, 1257, 5753, 13775, 13776, 13779, 1416, 1450, 1500, 5958, 13784, 2]
// Exports: default

// Module 13774 (AcceptInvite)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import ImageLoaderUtils from "ImageLoaderUtils" /* 1450 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import _mod1659 from "module_1659" /* 1659 */;
import useToken from "useToken" /* 5753 */;
import Card_Card from "Card/Card" /* 6858 */;
import useEaseInEaseOutLayoutAnimationsDefault from "useEaseInEaseOutLayoutAnimations" /* 13775 */;
import InviteDetailsDefault from "InviteDetails" /* 13776 */;
import InviteError from "InviteError" /* 13779 */;
import InviteBackgroundImage from "InviteBackgroundImage" /* 13784 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const InviteErrorDefault = InviteError;
const module_1659 = _mod1659;

let StyleSheet;
let c3;
let closure_4;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
function InviteResolving() {
  let obj3;
  const tmp = closure_8();
  const obj2 = { style: tmp.resolvingContainer, children: metroRequire(_false, obj3) };
  const obj = useToken;
  obj3 = { color: obj.useToken(nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT), size: "large" };
  return metroRequire(React3, obj2);
}
function AcceptInviteCardComponent(isGuildMember) {
  let entering;
  let exiting;
  let invite;
  let inviteError;
  ({ invite, inviteError } = isGuildMember);
  isGuildMember = isGuildMember.isGuildMember;
  let state1;
  const tmp = closure_8();
  ({ entering, exiting } = useEaseInEaseOutLayoutAnimationsDefault());
  useEaseInEaseOutLayoutAnimationsDefault();
  if (invite != null) {
    state1 = invite.state;
  }
  let tmp6 = null == state1;
  if (tmp6) {
    let channel;
    if (invite != null) {
      channel = invite.channel;
    }
    tmp6 = null == channel;
  }
  if (null != invite) {
    if (null != invite.state) {
      let LOADING;
      if (!tmp6) {
        const state = invite.state;
        if (InviteStates.RESOLVED === state) {
          if (!isGuildMember) {
            let DETAILS;
            let transient;
            if (inviteError != null) {
              transient = inviteError.transient;
            }
            if (transient) {
              DETAILS = constants.RETRY;
            }
            LOADING = DETAILS;
          }
          DETAILS = constants.DETAILS;
        } else if (InviteStates.ACCEPTED === state) {
          LOADING = constants.DETAILS;
        } else {
          if (InviteStates.EXPIRED !== state) {
            if (InviteStates.BANNED !== state) {
              if (InviteStates.ERROR !== state) {
                if (InviteStates.RESOLVING !== state) {
                  if (InviteStates.APP_NOT_OPENED !== state) {
                    if (InviteStates.APP_OPENED !== state) {
                      if (InviteStates.APP_OPENING !== state) {
                        if (InviteStates.ACCEPTING !== state) {
                          const obj = GlobalUtils;
                          obj.assertNever(state);
                        }
                      }
                    }
                  }
                }
                LOADING = constants.LOADING;
              }
            }
          }
          LOADING = constants.ERROR;
        }
      }
      let tmp17Result = metroRequire(InviteResolving, {});
      if (null != invite) {
        if (LOADING === constants.DETAILS) {
          const obj2 = { invite };
          const tmp2Result = InviteDetailsDefault;
          const merged = Object.assign(isGuildMember);
          tmp17Result = tmp17(tmp2Result, obj2);
        }
        const obj3 = { style: tmp.cardState, entering, exiting, children: tmp17Result };
        return metroRequire(module_1659.View, obj3, LOADING);
      }
      if (null != invite) {
        if (LOADING === constants.ERROR) {
          const obj4 = { invite };
          const tmp2Result2 = InviteErrorDefault;
          const merged1 = Object.assign(isGuildMember);
          tmp17Result = tmp17(tmp2Result2, obj4);
        }
      }
      if (LOADING === constants.RETRY) {
        const obj9 = { onPressRetry: null, onPressClose: null };
        ({ onPressJoin: obj5.onPressRetry, onPressClose: obj5.onPressClose } = isGuildMember);
        tmp17Result = tmp17(InviteError.RetryableInviteError, obj9);
      }
    }
  }
  LOADING = constants.LOADING;
}
({ ActivityIndicator: c3, View: closure_4, StyleSheet } = react_native);
const InviteStates = Constants.InviteStates;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { parentContainer: obj2, imageStyle: obj3, cardContainer: obj4, cardContent: { padding: 16, flex: 1, justifyContent: "center", alignItems: "center", width: "100%" }, cardState: { alignSelf: "stretch", alignItems: "center", justifyContent: "center" }, resolvingContainer: { padding: 64 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, alignItems: "center", justifyContent: "center" };
createStyles = createStyles.createStyles;
obj3 = { marginVertical: 0, resizeMode: "cover" };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { position: "absolute", flex: 1, width: "90%", alignItems: "center", justifyContent: "center", padding: 0, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_8 = createStyles(obj);
let closure_9 = module_1659.createAnimatedComponent(Card_Card.Card);
const constants = { LOADING: 0, [0]: "LOADING", DETAILS: 1, [1]: "DETAILS", ERROR: 2, [2]: "ERROR", RETRY: 3, [3]: "RETRY" };
const result = size.fileFinishedImporting("modules/accept_invite/native/AcceptInvite.tsx");

export default function AcceptInvite(invite) {
  let height;
  let items1;
  let items2;
  let obj10;
  let obj11;
  let obj20;
  let obj3;
  let tmp13Result;
  let width;
  invite = invite.invite;
  const merged = Object.assign(invite, Object.assign({ invite: 0 }));
  const tmp2 = closure_8();
  ({ height, width } = useWindowDimensionsDefault());
  let obj = invite;
  useWindowDimensionsDefault();
  if (invite == null) {
    obj = {};
  }
  const guild = obj.guild;
  let splash;
  if (guild != null) {
    splash = guild.splash;
  }
  let tmp7 = null;
  if (null != splash) {
    ({ id: obj2.id, splash: obj2.splash } = guild);
    const obj4 = { id: null, splash: null, size: width * obj3.getDevicePixelRatio() };
    const getGuildSplashSource = AvatarUtilsDefault.getGuildSplashSource;
    AvatarUtilsDefault;
    obj3 = ImageLoaderUtils;
    const guildSplashSource = getGuildSplashSource(obj4);
    tmp7 = null;
    if (null != guildSplashSource) {
      tmp7 = guildSplashSource;
    }
  }
  const items = [tmp2.imageStyle, { height, width }];
  const obj5 = { style: items1, children: items2 };
  items1 = [tmp2.parentContainer, { height, width }];
  const obj6 = { style: { height, width }, children: tmp13Result };
  const layout = tmp3(13775)().layout;
  const tmp11 = metroImportDefault;
  if (null != tmp7) {
    const obj7 = { source: tmp7, style: items };
    tmp13Result = tmp13(tmp3(5958), obj7);
  } else {
    const obj8 = { style: items };
    tmp13Result = tmp13(InviteBackgroundImage.InviteBackgroundImage, obj8);
  }
  items2 = [metroRequire(React3, obj6), ];
  const obj9 = { skipEntering: true, children: metroRequire(closure_9, obj10) };
  obj10 = { style: tmp2.cardContainer, layout, children: metroRequire(React3, obj11) };
  obj11 = { style: tmp2.cardContent, children: metroRequire(AcceptInviteCardComponent, obj20) };
  obj20 = { invite };
  const LayoutAnimationConfig = _mod1659.LayoutAnimationConfig;
  const merged1 = Object.assign(merged);
  items2[1] = metroRequire(LayoutAnimationConfig, obj9);
  return tmp11(React3, obj5);
};
