// Module ID: 19189
// Function ID: 19190
// Name: ConjureNativePreview
// Dependencies: [5, 32, 19, 17, 5436, 502, 5091, 5434, 2124, 19176, 5425, 7825, 1071, 5437, 21, 5242, 575, 6858, 5762, 19190, 15167, 504, 7828, 14699, 7889, 7667, 2157, 7813, 7845, 9906, 7352, 19191, 19192, 19193, 19195, 16464, 19197, 1113, 4381, 5776, 19200, 8880, 6050, 8789, 7851, 15084, 15029, 19201, 7887, 8012, 7611, 11659, 1381, 19203, 5426, 2]
// Exports: default

// Module 19189 (ConjureNativePreview)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import FramesConstants from "FramesConstants" /* 5437 */;
import Text_Text from "Text/Text" /* 5762 */;
import components_Button_Button from "components/Button/Button" /* 5776 */;
import useThemeDefault from "useTheme" /* 6050 */;
import Card_Card from "Card/Card" /* 6858 */;
import ReadStateActionCreators from "ReadStateActionCreators" /* 7611 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7828 */;
import leaveFrame from "leaveFrame" /* 7845 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 7851 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 7889 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8012 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 8880 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9906 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15029 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 19190 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19191 */;
import useConjureAuthorizePreviewWidgetDefault from "useConjureAuthorizePreviewWidget" /* 19200 */;
import ConjureProfileWidgetActionButtonDefault from "ConjureProfileWidgetActionButton" /* 19201 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5436 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import ReadStateStore from "ReadStateStore" /* 5434 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19176 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7825 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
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
    let bottom;
    let left;
    let right;
    let tmp = applicationId;
    let tmp2 = frameSurface;
    let obj = applicationId(frameSurface[20]);
    const conjureControlActive = obj.useConjureControlActive(projectId);
    let obj2 = flag;
    const items = [projectId, visible];
    const active = closure_15(projectId).active;
    const effect = flag.useEffect(() => () => closure_14(projectId), items);
    const tmp5 = closure_26();
    let obj3 = applicationId(frameSurface[21]);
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
    const tmp10 = projectId(tmp2[23])(applicationId, memo);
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
    const tmpResult = tmp(tmp2[25]);
    const application = tmpResult.useApplication(applicationId);
    const data = application.data;
    let tmp25 = flag2;
    const isLoading = application.isLoading;
    if (flag2) {
      tmp25 = null != data;
    }
    if (tmp25) {
      const tmpResult3 = tmp(tmp2[26]);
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
              obj2 = tmp(frameSurface[27]);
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
    const insets = tmp9(tmp2[30])().insets;
    top = insets.top;
    bottom = insets.bottom;
    left = insets.left;
    right = insets.right;
    const items6 = [top, bottom, left, right, flag];
    const memo1 = obj2.useMemo(() => {
      const rect = { top, bottom, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items6);
    context = obj2.useContext(context);
    let applicationId1;
    const tmp9Result = projectId(tmp2[32]);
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
      const obj6 = { frameId: tmp11.id, level: tmp(tmp2[35]).FrameStackLevel.WithinAppContent, presentation: memo1, spinnerWhileLoading: tmpResult4.isConjurePreviewSurface(tmp11.surface) };
      const tmp9Result3 = projectId(tmp2[33]);
      const tmp9Result4 = projectId(tmp2[34]);
      tmpResult4 = tmp(tmp2[22]);
      items7 = [closure_24(tmp9Result4, obj6), ];
      let tmp45Result = null;
      const tmp43 = customId;
      if (visible) {
        tmp45Result = null;
        if (active) {
          tmp45Result = null;
          if (!conjureControlActive) {
            const obj7 = { projectId };
            tmp45Result = tmp45(tmp9(tmp2[36]), obj7);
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
      const obj9 = { title: intl.string(projectId(tmp2[38]).lTPbnG), body: intl2.string(projectId(tmp2[38]).e6GiAZ), children: closure_24(Button, obj10) };
      intl = tmp(tmp2[37]).intl;
      intl2 = tmp(tmp2[37]).intl;
      obj10 = { variant: "primary", size: "sm", text: intl3.string(projectId(tmp2[38])["WFJ/vb"]), onPress: fn, loading: first1 };
      Button = tmp(tmp2[39]).Button;
      intl3 = tmp(tmp2[37]).intl;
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
  const obj = { title: intl.string(_modDef4381.HSmn1d), body: intl2.string(_modDef4381["5ptUPz"]), children: items };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  useConjureAuthorizePreviewWidgetDefault(projectId, applicationId);
  intl = intl9.intl;
  intl2 = intl9.intl;
  const obj2 = { variant: "primary", size: "sm", text: intl3.string(_modDef4381.vYIlne), loading: pending, onPress: authorize };
  const Button = components_Button_Button.Button;
  intl3 = intl9.intl;
  items = [closure_24(Button, obj2), ];
  let tmp8Result = null;
  const tmp5 = closure_25;
  const tmp6 = StatusCard;
  const tmp8 = closure_24;
  if (failed) {
    const obj3 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp.cardText, accessibilityRole: "alert", children: intl4.string(_modDef4381.UWeNpn) };
    const Text = tmp7(5762).Text;
    intl4 = tmp7(1113).intl;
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
  let obj = applicationId(8789);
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
    const obj3 = { title: intl.string(_modDef4381["08U+YO"]), body: intl2.string(_modDef4381.pKBfrc) };
    intl = tmp6(1113).intl;
    intl2 = tmp6(1113).intl;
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
  let obj4;
  let state;
  let tmp28Result;
  let tmp4;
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
  let obj = react;
  let tmp2 = stateFromStores;
  const tmp3 = stateFromStores(react.useState(null), 2);
  [tmp4, c2] = tmp3;
  let previewApplicationId1;
  if (tmp4 != null) {
    previewApplicationId1 = tmp4.previewApplicationId;
  }
  channelId = null;
  if (previewApplicationId1 === previewApplicationId) {
    channelId = tmp4.channelId;
  }
  let obj2 = projectId(504);
  const items = [ChannelStore];
  const items1 = [channelId];
  stateFromStores = obj2.useStateFromStores(items, () => {
    let channel = null;
    if (null != channelId) {
      channel = ChannelStore.getChannel(tmp);
    }
    return channel;
  }, items1);
  const tmp2Result = tmp2(obj.useState(null), 2);
  react = tmp2Result[1];
  closure_6 = tmp11;
  const items2 = [projectId, previewApplicationId, stateFromStores, tmp2Result[0] === previewApplicationId];
  const effect = obj.useEffect(() => {
    if (null == stateFromStores) {
      let tmp = closure_6;
      if (!tmp) {
        let c0 = false;
        let obj = projectId(c2[48]);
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
  const effect1 = obj.useEffect(() => {
    if (null != id) {
      const obj = ChannelActionCreatorsDefault;
      obj.preload(closure_22, tmp);
    }
  }, items3);
  const items4 = [ReadStateStore];
  const items5 = [id];
  const tmp7Result = projectId(504);
  stateFromStores1 = tmp7Result.useStateFromStores(items4, () => {
    const hasUnreadResult = null != id && ReadStateStore.hasUnread(tmp);
    return hasUnreadResult;
  }, items5);
  const items6 = [AppStateStore];
  const tmp7Result3 = projectId(504);
  stateFromStores2 = tmp7Result3.useStateFromStores(items6, () => state.getState() === constants.ACTIVE);
  const items7 = [stateFromStores, stateFromStores1, stateFromStores2];
  const effect2 = obj.useEffect(() => {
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
  const callback = obj.useCallback(() => closure_5(null), []);
  if (tmp2Result[0] === previewApplicationId) {
    const obj3 = { title: intl.string(previewApplicationId(4381)["VP/O8s"]), body: intl2.string(previewApplicationId(4381).Sl9ITD), children: closure_24(Button, obj4) };
    intl = tmp7(1113).intl;
    intl2 = tmp7(1113).intl;
    obj4 = { variant: "secondary", size: "sm", text: intl3.string(projectId(1113).t["5911Lb"]), onPress: callback };
    Button = tmp7(5776).Button;
    intl3 = tmp7(1113).intl;
    tmp28Result = closure_24(StatusCard, obj3);
  } else if (null == stateFromStores) {
    const obj5 = { style: tmp.centered, children: closure_24(closure_6, {}) };
    tmp28Result = closure_24(stateFromStores1, obj5);
  } else {
    const obj6 = { style: tmp.dm, children: items8 };
    const obj7 = { guildId, channelId: stateFromStores.id, chatInputRef: tmp19, screenIndex: "conjure-preview", alwaysRespectKeyboard: true, disableGradient: true };
    items8 = [closure_24(previewApplicationId(11659), obj7, stateFromStores.id), ];
    let tmp30Result = null;
    const tmp28 = closure_25;
    const tmp29 = stateFromStores1;
    const tmp30 = closure_24;
    const tmp7Result4 = projectId(1381);
    if (tmp7Result4.isAndroid()) {
      tmp30Result = tmp30(tmp7(19203).PortalKeyboardRenderer, { portal: true });
    }
    items8[1] = tmp30Result;
    tmp28Result = tmp28(tmp29, obj6);
  }
  return tmp28Result;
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
  let availability;
  let botInstall;
  let frameHostAvailable;
  let frameLaunchParams;
  let frameSurface;
  let intl;
  let intl2;
  let intl3;
  let intl6;
  let intl7;
  let intl8;
  let items2;
  let mode;
  let moveSettling;
  let obj5;
  let previewApplicationId;
  let string2;
  let tmp15Result;
  let waitingForPreviewBot;
  let widgetApplicationId;
  projectId = projectId.projectId;
  ({ previewApplicationId, mode, availability, widgetApplicationId, botInstall, moveSettling } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable, waitingForPreviewBot } = projectId);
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
    if (null != botInstall) {
      if ("settling" !== moveSettling) {
        const obj4 = { title: intl.string(_modDef4381.xlEjZ8), body: intl2.string(_modDef4381["4ByPbd"]), children: closure_24(Button, obj5) };
        intl = tmp2(1113).intl;
        let tmp9 = importDefault;
        intl2 = tmp2(1113).intl;
        obj5 = { variant: "primary", size: "sm", text: intl3.string(_modDef4381.RGeB11), onPress: null, loading: null };
        Button = tmp2(5776).Button;
        intl3 = tmp2(1113).intl;
        ({ onAddBot: obj3.onPress, loading: obj3.loading } = botInstall);
        return closure_24(StatusCard, obj4);
      }
    }
    if ("settling" === moveSettling) {
      const obj6 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: items2 };
      items2 = [closure_24(closure_6, {}), ];
      const obj7 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: intl8.string(_modDef4381["+1Em5x"]) };
      const Text = tmp2(5762).Text;
      intl8 = tmp2(1113).intl;
      items2[1] = closure_24(Text, obj7);
      return closure_25(closure_8, obj6);
    } else if ("frame" === mode) {
      let tmp25Result;
      if (frameHostAvailable) {
        const obj8 = { applicationId: previewApplicationId, projectId, frameSurface, launch: frameLaunchParams, visible: true, moved: "settled" === moveSettling };
        tmp25Result = tmp25(PreviewFrame, obj8);
      } else {
        const obj9 = { title: intl6.string(_modDef4381["7k4GyN"]), body: intl7.string(_modDef4381.zdIy3R) };
        intl6 = tmp2(1113).intl;
        intl7 = tmp2(1113).intl;
        tmp25Result = tmp25(StatusCard, obj9);
      }
      return tmp25Result;
    } else if ("widget" === mode) {
      let tmp19 = null;
      if (null != widgetApplicationId) {
        let tmp22;
        if ("unavailable-not-authorized" === availability.profileState) {
          const obj10 = { projectId, applicationId: widgetApplicationId };
          tmp22 = closure_24(PreviewWidgetAuthorize, obj10);
        } else {
          const obj11 = { projectId, applicationId: widgetApplicationId, revoked: "unavailable-authorization-revoked" === availability.profileState };
          tmp22 = closure_24(PreviewWidget, obj11);
        }
        tmp19 = tmp22;
      }
      return tmp19;
    } else if ("bot" === mode) {
      const obj12 = { projectId, previewApplicationId };
      return closure_24(PreviewBot, obj12);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      let JZvIcM;
      let tmp15;
      const intl4 = tmp2(1113).intl;
      const string = intl4.string;
      const tmp13 = _modDef4381;
      const tmp10 = closure_24;
      const tmp11 = StatusCard;
      if (stateFromStores) {
        JZvIcM = tmp13.JZvIcM;
        tmp15 = tmp12;
      } else {
        JZvIcM = tmp13["7k4GyN"];
        tmp15 = tmp12;
      }
      const obj23 = { title: string(JZvIcM), body: string2(stateFromStores ? tmp15Result.VXcQmF : tmp15Result.zdIy3R) };
      const intl5 = tmp2(1113).intl;
      string2 = intl5.string;
      tmp15Result = tmp15(4381);
      return tmp10(tmp11, obj23);
    }
  }
};
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
