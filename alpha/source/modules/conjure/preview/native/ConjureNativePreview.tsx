// Module ID: 19355
// Function ID: 19356
// Name: ConjureNativePreview
// Dependencies: [5, 32, 19, 17, 5500, 502, 5162, 5498, 2125, 19315, 5489, 7897, 1071, 5501, 21, 5310, 575, 1635, 5822, 1382, 6929, 5831, 19356, 15279, 504, 7900, 14807, 7966, 7738, 2158, 7884, 7921, 9990, 7423, 19357, 19358, 19359, 19361, 16585, 19363, 1114, 4451, 5845, 19366, 8961, 6120, 8870, 7927, 15195, 15140, 19367, 7964, 8089, 7682, 11755, 19369, 5490, 2]
// Exports: default

// Module 19355 (ConjureNativePreview)
import nativeDefault from "native" /* 575 */;
import intl12 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5490 */;
import FramesConstants from "FramesConstants" /* 5501 */;
import Text_Text from "Text/Text" /* 5831 */;
import components_Button_Button from "components/Button/Button" /* 5845 */;
import useThemeDefault from "useTheme" /* 6120 */;
import Card_Card from "Card/Card" /* 6929 */;
import ReadStateActionCreators from "ReadStateActionCreators" /* 7682 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import leaveFrame from "leaveFrame" /* 7921 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7927 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 7966 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8089 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 8961 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9990 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15140 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 19356 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19357 */;
import useConjureAuthorizePreviewWidgetDefault from "useConjureAuthorizePreviewWidget" /* 19366 */;
import ConjureProfileWidgetActionButtonDefault from "ConjureProfileWidgetActionButton" /* 19367 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5500 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import ReadStateStore from "ReadStateStore" /* 5498 */;
import AppStateStore from "AppStateStore" /* 2125 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19315 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c1, c3, dependencyMap;

let closure_14;
let closure_15;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_22;
let closure_24;
let closure_25;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function StatusCard(body) {
  let Card;
  let children;
  let items;
  let items1;
  let obj2;
  let obj3;
  let title;
  body = body.body;
  ({ title, children } = body);
  const tmp = closure_26();
  const obj = { style: tmp.centered, children: closure_24(Card, obj2) };
  obj2 = { variant: "primary", style: tmp.card, children: closure_25(metroImportAll, obj3) };
  obj3 = { style: tmp.cardBody, children: items1 };
  const obj4 = { style: tmp.cardCopy, children: items };
  Card = Card_Card.Card;
  items = [, ];
  const obj5 = { variant: "heading-sm/semibold", color: "text-default", style: tmp.cardText, children: title };
  items[0] = closure_24(Text_Text.Text, obj5);
  let tmp2Result = null;
  if (null != body) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", style: tmp.cardText, children: body };
    tmp2Result = tmp2(Text_Text.Text, obj6);
  }
  items[1] = tmp2Result;
  items1 = [closure_25(metroImportAll, obj4), children];
  return closure_24(metroImportAll, obj);
}
function HoldSwipeExit() {
  useEdgeOnlySwipeExitDefault(true);
  return null;
}
class PreviewFrame {
  constructor(applicationId) {
    let Button;
    let intl;
    let intl2;
    let intl3;
    let items7;
    let items8;
    let obj10;
    let tmp40Result;
    let tmpResult4;
    applicationId = applicationId.applicationId;
    const projectId = applicationId.projectId;
    let frameSurface = applicationId.frameSurface;
    const launch = applicationId.launch;
    const visible = applicationId.visible;
    let flag = applicationId.headerVisible;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = applicationId.moved;
    if (flag2 === undefined) {
      flag2 = false;
    }
    let memo;
    let closure_10;
    let iframeId;
    let combined;
    let closure_13;
    let closure_14;
    let closure_15;
    let closure_16;
    let top;
    let left;
    let right;
    let tmp = applicationId;
    let tmp2 = frameSurface;
    let obj = applicationId(frameSurface[23]);
    const conjureControlActive = obj.useConjureControlActive(projectId);
    let obj2 = flag;
    const items = [projectId, visible];
    const active = closure_15(projectId).active;
    const effect = flag.useEffect(() => () => closure_14(projectId), items);
    const tmp5 = closure_26();
    let obj3 = applicationId(frameSurface[24]);
    const items1 = [closure_16];
    const stateFromStores = obj3.useStateFromStores(items1, () => {
      const obj = conjurePreviewSurface;
      return obj.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId));
    });
    let customId;
    if (launch != null) {
      customId = launch.customId;
    }
    const items2 = [stateFromStores, frameSurface, customId];
    memo = obj2.useMemo(() => {
      const obj = conjurePreviewSurface;
      return obj.getConjurePreviewSurface(stateFromStores, frameSurface, customId);
    }, items2);
    const tmp10 = projectId(tmp2[26])(applicationId, memo);
    closure_10 = tmp10;
    let tmp11 = null;
    if (null != tmp10) {
      tmp11 = null;
      if (isLaunched(tmp10)) {
        tmp11 = tmp10;
      }
    }
    iframeId = undefined;
    if (tmp11 != null) {
      iframeId = tmp11.data.iframeId;
    }
    if (iframeId == null) {
      iframeId = null;
    }
    const items3 = [iframeId, visible];
    const effect1 = obj2.useEffect(() => {
      if (null != iframeId) {
        const obj = ConjurePlatformUtils;
        const result = obj.setConjurePreviewFrameVisibility(tmp, visible);
      }
    }, items3);
    let str;
    if (launch != null) {
      str = launch.customId;
    }
    if (str == null) {
      str = "";
    }
    combined = "" + frameSurface + ":" + str;
    const tmp17 = visible(obj2.useState(null), 2);
    closure_13 = tmp19;
    const first = tmp17[0];
    const tmp20 = visible(obj2.useState(combined), 2);
    const tmp16 = visible;
    if (tmp20[0] !== combined) {
      tmp20[1](combined);
      tmp17[1](null);
    }
    closure_14 = tmp23;
    const tmpResult = tmp(tmp2[28]);
    const application = tmpResult.useApplication(applicationId);
    const data = application.data;
    let tmp25 = flag2;
    const isLoading = application.isLoading;
    if (flag2) {
      tmp25 = null != data;
    }
    if (tmp25) {
      const tmpResult3 = tmp(tmp2[29]);
      tmp25 = !tmpResult3.isEmbeddedApplication(data);
    }
    let tmp26 = tmp25;
    if (!tmp26) {
      tmp26 = flag2 && null == data && isLoading;
    }
    closure_15 = tmp26;
    const tmp16Result = tmp16(obj2.useState(false), 2);
    closure_16 = tmp16Result[1];
    const first1 = tmp16Result[0];
    const items4 = [applicationId];
    let fn = obj2.useCallback(launch(function*(arg0, value) {
      let c2;
      let closure_0;
      let obj2;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_16(true);
              frameSurface = 1;
              c1 = 2;
              c3 = 1;
              const obj5 = { value: obj2.fetchConjureApplication(applicationId), done: false };
              obj2 = tmp(frameSurface[30]);
              return obj5;
            }
          } else {
            if (1 === tmp4) {
              frameSurface = 0;
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              frameSurface = 0;
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              frameSurface = 0;
            }
            closure_128_16(false);
            c3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          if (0 === frameSurface) {
            c3 = 3;
            throw tmp13;
          } else {
            c1 = 1;
          }
        }
      }
    }), items4);
    const items5 = [applicationId, first === combined, tmp10, tmp26, launch, combined, flag2, memo];
    const effect2 = obj2.useEffect(() => {
      const tmp = closure_15;
      if (!tmp) {
        const tmp2 = closure_14;
        if (!tmp2) {
          if (null == closure_10) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              const obj = leaveFrame;
              obj.leaveFrame(mainFrame.id);
            }
            const obj3 = { applicationId, surface: memo, launch, showErrorModal: !flag2 };
            const obj2 = FramesActionCreatorsDefault;
            const launchFrameResult = obj2.launchFrame(obj3);
            launchFrameResult.catch(() => closure_1_13(combined));
          }
        }
      }
    }, items5);
    const insets = tmp9(tmp2[33])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    const items6 = [top, left, right, flag];
    const memo1 = obj2.useMemo(() => {
      const rect = { top, bottom: 0, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items6);
    context = obj2.useContext(context);
    let applicationId1;
    const tmp9Result = projectId(tmp2[35]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp9Result(applicationId1);
    if (null != tmp11) {
      let obj4 = { style: tmp5.frame, children: items8 };
      let obj5 = { projectId, active: conjureControlActive, visible, children: items7 };
      const obj6 = { frameId: tmp11.id, level: tmp(tmp2[38]).FrameStackLevel.WithinAppContent, presentation: memo1, spinnerWhileLoading: tmpResult4.isConjurePreviewSurface(tmp11.surface) };
      const tmp9Result3 = projectId(tmp2[36]);
      const tmp9Result4 = projectId(tmp2[37]);
      tmpResult4 = tmp(tmp2[25]);
      items7 = [closure_24(tmp9Result4, obj6), ];
      let tmp45Result = null;
      const tmp43 = customId;
      if (visible) {
        tmp45Result = null;
        if (active) {
          tmp45Result = null;
          if (!conjureControlActive) {
            const obj7 = { projectId };
            tmp45Result = tmp45(tmp9(tmp2[39]), obj7);
          }
        }
      }
      items7[1] = tmp45Result;
      items8 = [closure_25(tmp9Result3, obj5), ];
      let tmp45Result2 = null;
      if (visible) {
        tmp45Result2 = null;
        if (context) {
          tmp45Result2 = tmp45(HoldSwipeExit, {});
        }
      }
      items8[1] = tmp45Result2;
      tmp40Result = tmp42(tmp43, obj4);
    } else {
      if (first !== combined) {
        if (!tmp25) {
          const obj8 = { style: tmp5.centered, children: closure_24(flag2, {}) };
          tmp40Result = closure_24(customId, obj8);
        }
      }
      const obj9 = { title: intl.string(projectId(tmp2[41]).lTPbnG), body: intl2.string(projectId(tmp2[41]).e6GiAZ), children: closure_24(Button, obj10) };
      intl = tmp(tmp2[40]).intl;
      intl2 = tmp(tmp2[40]).intl;
      obj10 = { variant: "primary", size: "sm", text: intl3.string(projectId(tmp2[41])["WFJ/vb"]), onPress: fn, loading: first1 };
      Button = tmp(tmp2[42]).Button;
      intl3 = tmp(tmp2[40]).intl;
      const tmp41 = StatusCard;
      if (!tmp25) {
        fn = () => closure_13(null);
      }
      tmp40Result = tmp40(tmp41, obj9);
    }
    return tmp40Result;
  }
}
function PreviewWidgetAuthorize(arg0) {
  let applicationId;
  let authorize;
  let failed;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let pending;
  let projectId;
  ({ projectId, applicationId } = arg0);
  const tmp = closure_26();
  const obj = { title: intl.string(_modDef4451.HSmn1d), body: intl2.string(_modDef4451["5ptUPz"]), children: items };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  useConjureAuthorizePreviewWidgetDefault(projectId, applicationId);
  intl = intl12.intl;
  intl2 = intl12.intl;
  const obj2 = { variant: "primary", size: "sm", text: intl3.string(_modDef4451.vYIlne), loading: pending, onPress: authorize };
  const Button = components_Button_Button.Button;
  intl3 = intl12.intl;
  items = [closure_24(Button, obj2), ];
  let tmp8Result = null;
  const tmp5 = closure_25;
  const tmp6 = StatusCard;
  const tmp8 = closure_24;
  if (failed) {
    const obj3 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp.cardText, accessibilityRole: "alert", children: intl4.string(_modDef4451.UWeNpn) };
    const Text = tmp7(5831).Text;
    intl4 = tmp7(1114).intl;
    tmp8Result = tmp8(Text, obj3);
  }
  items[1] = tmp8Result;
  return tmp5(tmp6, obj);
}
function PreviewWidget(applicationId) {
  let id;
  let intl;
  let intl2;
  let items2;
  let items3;
  let projectId;
  let revoked;
  let tmp13;
  applicationId = applicationId.applicationId;
  ({ projectId, revoked } = applicationId);
  const tmp = closure_26();
  const tmp4 = UserProfileSharedStylesDefault();
  const tmp5 = useThemeDefault();
  let obj = applicationId(8870);
  const containerBackground = obj.useUserProfileColors({ theme: tmp5, primaryColor: null, secondaryColor: null }).containerBackground;
  const items = [AuthenticationStore];
  const obj2 = applicationId(504);
  const stateFromStores = obj2.useStateFromStores(items, () => id.getId());
  const items1 = [applicationId];
  const memo = react.useMemo(() => {
    const obj = { applicationId };
    const applicationWidget = new UserProfileApplicationWidgetTypes.ApplicationWidget(obj);
    return applicationWidget;
  }, items1);
  if (revoked) {
    const obj3 = { title: intl.string(_modDef4451["08U+YO"]), body: intl2.string(_modDef4451.pKBfrc) };
    intl = tmp6(1114).intl;
    intl2 = tmp6(1114).intl;
    tmp13 = closure_24(StatusCard, obj3);
  } else {
    const obj5 = { userId: stateFromStores, widget: memo, rendererProps: tmp9, cardStyle: items2 };
    items2 = [tmp4.card, ];
    const obj4 = { contentContainerStyle: tmp.widget, children: items3 };
    const obj6 = { backgroundColor: containerBackground };
    items2[1] = obj6;
    items3 = [closure_24(UserProfileApplicationWidgetCardDefault, obj5), ];
    const obj7 = { projectId };
    items3[1] = closure_24(ConjureProfileWidgetActionButtonDefault, obj7);
    tmp13 = closure_25(closure_7, obj4);
  }
  return tmp13;
}
function PreviewBot(projectId) {
  let Button;
  let _undefined;
  let c2;
  let closure_5;
  let intl;
  let intl2;
  let intl3;
  let items8;
  let items9;
  let obj5;
  let state;
  let tmp30Result;
  let tmp9;
  projectId = projectId.projectId;
  const previewApplicationId = projectId.previewApplicationId;
  dependencyMap = undefined;
  let channelId;
  let stateFromStores;
  react = undefined;
  let closure_6;
  let id;
  let stateFromStores1;
  let stateFromStores2;
  let tmp = closure_26();
  let tmp2 = previewApplicationId;
  const tmp4 = projectId;
  const bottom = previewApplicationId(1635)().bottom;
  let obj = projectId(5822);
  const token = obj.useToken(previewApplicationId(575).modules.mobile.CHAT_INPUT_FLOATING_OFFSET_MINIMUM);
  let obj2 = projectId(1382);
  let num = 0;
  if (obj2.isIOS()) {
    const _Math = Math;
    num = Math.max(0, bottom - token);
  }
  [tmp9, c2] = stateFromStores(react.useState(null), 2);
  let previewApplicationId1;
  stateFromStores(react.useState(null), 2);
  const tmp7 = stateFromStores;
  if (tmp9 != null) {
    previewApplicationId1 = tmp9.previewApplicationId;
  }
  channelId = null;
  if (previewApplicationId1 === previewApplicationId) {
    channelId = tmp9.channelId;
  }
  const items = [ChannelStore];
  const items1 = [channelId];
  const tmp4Result = tmp4(504);
  stateFromStores = tmp4Result.useStateFromStores(items, () => {
    let channel = null;
    if (null != channelId) {
      channel = ChannelStore.getChannel(tmp);
    }
    return channel;
  }, items1);
  const tmp7Result = tmp7(react.useState(null), 2);
  react = tmp7Result[1];
  closure_6 = tmp14;
  const items2 = [projectId, previewApplicationId, stateFromStores, tmp7Result[0] === previewApplicationId];
  const effect = obj3.useEffect(() => {
    if (null == stateFromStores) {
      let tmp = closure_6;
      if (!tmp) {
        let c0 = false;
        let obj = projectId(c2[51]);
        const conjurePreviewDm = obj.loadConjurePreviewDm(c0);
        conjurePreviewDm.then((channelId) => {
          const tmp = c0;
          if (!tmp) {
            const obj = { previewApplicationId, channelId };
            c2(obj);
          }
        }, () => {
          const tmp = c0;
          if (!tmp) {
            closure_5(previewApplicationId);
          }
        });
        return () => {
          c0 = true;
        };
      }
    }
  }, items2);
  id = undefined;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  const items3 = [id];
  const effect1 = obj3.useEffect(() => {
    if (null != id) {
      const obj = ChannelActionCreatorsDefault;
      obj.preload(closure_22, tmp);
    }
  }, items3);
  const items4 = [ReadStateStore];
  const items5 = [id];
  const tmp4Result4 = tmp4(504);
  stateFromStores1 = tmp4Result4.useStateFromStores(items4, () => {
    const hasUnreadResult = null != id && ReadStateStore.hasUnread(tmp);
    return hasUnreadResult;
  }, items5);
  const items6 = [AppStateStore];
  const tmp4Result5 = tmp4(504);
  stateFromStores2 = tmp4Result5.useStateFromStores(items6, () => state.getState() === constants.ACTIVE);
  const items7 = [stateFromStores, stateFromStores1, stateFromStores2];
  const effect2 = obj3.useEffect(() => {
    let tmp2 = null != stateFromStores;
    const tmp = stateFromStores;
    if (tmp2) {
      tmp2 = stateFromStores1;
    }
    if (tmp2) {
      tmp2 = stateFromStores2;
    }
    if (tmp2) {
      const obj2 = { section: constants3.CHANNEL, object: constants.ACK_INCOMING_MESSAGE, objectType: constants2.ACK_AUTOMATIC };
      const obj = ReadStateActionCreators;
      obj.ackChannel(tmp, obj2);
    }
  }, items7);
  const callback = obj3.useCallback(() => closure_5(null), []);
  if (tmp7Result[0] === previewApplicationId) {
    const obj4 = { title: intl.string(tmp2(4451)["VP/O8s"]), body: intl2.string(tmp2(4451).Sl9ITD), children: closure_24(Button, obj5) };
    intl = tmp4(1114).intl;
    intl2 = tmp4(1114).intl;
    obj5 = { variant: "secondary", size: "sm", text: intl3.string(tmp4(1114).t["5911Lb"]), onPress: callback };
    Button = tmp4(5845).Button;
    intl3 = tmp4(1114).intl;
    tmp30Result = closure_24(StatusCard, obj4);
  } else if (null == stateFromStores) {
    const obj6 = { style: tmp.centered, children: closure_24(closure_6, {}) };
    tmp30Result = closure_24(stateFromStores1, obj6);
  } else {
    const obj7 = { style: items8, children: items9 };
    items8 = [tmp.dm, ];
    const obj8 = { marginBottom: -num };
    items8[1] = obj8;
    const obj9 = { guildId, channelId: stateFromStores.id, chatInputRef: tmp22, screenIndex: "conjure-preview", alwaysRespectKeyboard: true, disableGradient: true };
    items9 = [closure_24(tmp2(11755), obj9, stateFromStores.id), ];
    let tmp32Result = null;
    const tmp30 = closure_25;
    const tmp31 = stateFromStores1;
    const tmp32 = closure_24;
    const tmp4Result6 = tmp4(1382);
    if (tmp4Result6.isAndroid()) {
      tmp32Result = tmp32(tmp4(19369).PortalKeyboardRenderer, { portal: true });
    }
    items9[1] = tmp32Result;
    tmp30Result = tmp30(tmp31, obj7);
  }
  return tmp30Result;
}
let react = react_mod;
({ ActivityIndicator: metroRequire, ScrollView: metroImportDefault, View: metroImportAll } = react_native);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
({ AnalyticsObjects: closure_18, AnalyticsObjectTypes: closure_19, AnalyticsSections: closure_20, AppStates: closure_21, ME: closure_22 } = Constants);
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_24, jsxs: closure_25 } = Fragment);
let createStyles = createStyles_mod;
let obj = { frame: { flex: 1 }, centered: obj2, settling: obj3, card: { alignSelf: "stretch" }, cardBody: obj4, cardCopy: obj5, cardText: { textAlign: "center" }, widget: obj6, dm: { flex: 1 } };
obj2 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
obj4 = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj6 = { padding: nativeDefault.space.PX_16 };
let closure_26 = createStyles(obj);
let context = react.createContext(false);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativePreview.tsx");

export default function ConjureNativePreview(projectId) {
  let Button;
  let Button2;
  let availability;
  let botInstall;
  let botLive;
  let frameHostAvailable;
  let frameLaunchParams;
  let frameSurface;
  let intl;
  let intl10;
  let intl11;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl9;
  let items2;
  let mode;
  let obj4;
  let obj7;
  let previewApplicationId;
  let string2;
  let tmp18Result;
  let widgetApplicationId;
  projectId = projectId.projectId;
  ({ previewApplicationId, mode, availability, widgetApplicationId, botInstall, botLive } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable } = projectId);
  if (botLive === undefined) {
    botLive = null;
  }
  const moveSettling = projectId.moveSettling;
  const waitingForPreviewBot = projectId.waitingForPreviewBot;
  let tmp = closure_26();
  const items = [ConjureProjectStore, ConjurePublishStatusStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let tmp9;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
    let surface;
    const tmp = projectId;
    if (publishStatus != null) {
      surface = publishStatus.surface;
    }
    if (null != surface) {
      tmp9 = "automod" === surface;
    } else {
      const project = ConjureProjectStore.getProject(tmp);
      let hasItem;
      if (project != null) {
        const preview_supported_surfaces = project.preview_supported_surfaces;
        if (preview_supported_surfaces != null) {
          hasItem = preview_supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.AUTOMOD);
        }
      }
      tmp9 = true === hasItem;
    }
    return tmp9;
  }, items1);
  if (waitingForPreviewBot) {
    const obj2 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: closure_24(closure_6, {}) };
    return closure_24(closure_8, obj2);
  } else {
    if (null != botLive) {
      if ("settling" !== moveSettling) {
        const obj3 = { title: intl.string(_modDef4451.d2sT9m), body: intl2.string(_modDef4451.w80StK), children: closure_24(Button, obj4) };
        intl = tmp2(1114).intl;
        let tmp9 = importDefault;
        intl2 = tmp2(1114).intl;
        obj4 = { variant: "primary", size: "sm", text: intl3.string(_modDef4451.EhlAIs), onPress: botLive.onOpenBotDm };
        Button = tmp2(5845).Button;
        intl3 = tmp2(1114).intl;
        return closure_24(StatusCard, obj3);
      }
    }
    if (null != botInstall) {
      if ("settling" !== moveSettling) {
        const obj6 = { title: intl4.string(_modDef4451.xlEjZ8), body: intl5.string(_modDef4451["4ByPbd"]), children: closure_24(Button2, obj7) };
        intl4 = tmp2(1114).intl;
        intl5 = tmp2(1114).intl;
        obj7 = { variant: "primary", size: "sm", text: intl6.string(_modDef4451.RGeB11), onPress: null, loading: null };
        Button2 = tmp2(5845).Button;
        intl6 = tmp2(1114).intl;
        ({ onAddBot: obj5.onPress, loading: obj5.loading } = botInstall);
        return closure_24(StatusCard, obj6);
      }
    }
    if ("settling" === moveSettling) {
      const obj8 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: items2 };
      items2 = [closure_24(closure_6, {}), ];
      const obj9 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: intl11.string(_modDef4451["+1Em5x"]) };
      const Text = tmp2(5831).Text;
      intl11 = tmp2(1114).intl;
      items2[1] = closure_24(Text, obj9);
      return closure_25(closure_8, obj8);
    } else if ("frame" === mode) {
      let tmp28Result;
      if (frameHostAvailable) {
        const obj10 = { applicationId: previewApplicationId, projectId, frameSurface, launch: frameLaunchParams, visible: true, moved: "settled" === moveSettling };
        tmp28Result = tmp28(PreviewFrame, obj10);
      } else {
        const obj11 = { title: intl9.string(_modDef4451["7k4GyN"]), body: intl10.string(_modDef4451.zdIy3R) };
        intl9 = tmp2(1114).intl;
        intl10 = tmp2(1114).intl;
        tmp28Result = tmp28(StatusCard, obj11);
      }
      return tmp28Result;
    } else if ("widget" === mode) {
      let tmp22 = null;
      if (null != widgetApplicationId) {
        let tmp25;
        if ("unavailable-not-authorized" === availability.profileState) {
          const obj12 = { projectId, applicationId: widgetApplicationId };
          tmp25 = closure_24(PreviewWidgetAuthorize, obj12);
        } else {
          const obj13 = { projectId, applicationId: widgetApplicationId, revoked: "unavailable-authorization-revoked" === availability.profileState };
          tmp25 = closure_24(PreviewWidget, obj13);
        }
        tmp22 = tmp25;
      }
      return tmp22;
    } else if ("bot" === mode) {
      const obj14 = { projectId, previewApplicationId };
      return closure_24(PreviewBot, obj14);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      let JZvIcM;
      let tmp18;
      const intl7 = tmp2(1114).intl;
      const string = intl7.string;
      const tmp16 = _modDef4451;
      const tmp13 = closure_24;
      const tmp14 = StatusCard;
      if (stateFromStores) {
        JZvIcM = tmp16.JZvIcM;
        tmp18 = tmp15;
      } else {
        JZvIcM = tmp16["7k4GyN"];
        tmp18 = tmp15;
      }
      const obj27 = { title: string(JZvIcM), body: string2(stateFromStores ? tmp18Result.VXcQmF : tmp18Result.zdIy3R) };
      const intl8 = tmp2(1114).intl;
      string2 = intl8.string;
      tmp18Result = tmp18(4451);
      return tmp13(tmp14, obj27);
    }
  }
};
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
