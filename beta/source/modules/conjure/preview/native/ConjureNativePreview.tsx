// Module ID: 18689
// Function ID: 18690
// Name: ConjureNativePreview
// Dependencies: [5, 32, 19, 17, 6994, 502, 4950, 6990, 2120, 18676, 6992, 1071, 6995, 21, 5101, 575, 6203, 5692, 18690, 14804, 504, 7735, 14131, 7785, 7029, 2152, 7725, 7749, 10056, 5676, 18691, 18692, 18693, 18695, 16022, 18697, 1112, 4284, 5699, 9546, 5310, 9548, 6232, 14730, 14675, 7783, 7905, 7525, 11841, 1380, 18699, 6173, 2]
// Exports: default

// Module 18689 (ConjureNativePreview)
import nativeDefault from "native" /* 575 */;
import intl12 from "intl" /* 1112 */;
import _modDef4284 from "module_4284" /* 4284 */;
import useThemeDefault from "useTheme" /* 5310 */;
import Text_Text from "Text/Text" /* 5692 */;
import components_Button_Button from "components/Button/Button" /* 5699 */;
import Card_Card from "Card/Card" /* 6203 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 6232 */;
import FramesConstants from "FramesConstants" /* 6995 */;
import ReadStateActionCreators from "ReadStateActionCreators" /* 7525 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7735 */;
import leaveFrame from "leaveFrame" /* 7749 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 7785 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 7905 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 9546 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10056 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 14675 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 18690 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 18691 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 6994 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import ReadStateStore from "ReadStateStore" /* 6990 */;
import AppStateStore from "AppStateStore" /* 2120 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 18676 */;
import ConjureProjectStore from "ConjureProjectStore" /* 6992 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5101 */;
import size from "module_2" /* 2 */;

let c1, c3, dependencyMap;

let closure_14;
let closure_15;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_23;
let closure_24;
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
  const tmp = closure_25();
  const obj = { style: tmp.centered, children: sidebars(Card, obj2) };
  obj2 = { variant: "primary", style: tmp.card, children: closure_24(metroImportAll, obj3) };
  obj3 = { style: tmp.cardBody, children: items1 };
  const obj4 = { style: tmp.cardCopy, children: items };
  Card = Card_Card.Card;
  items = [, ];
  const obj5 = { variant: "heading-sm/semibold", color: "text-default", style: tmp.cardText, children: title };
  items[0] = sidebars(Text_Text.Text, obj5);
  let tmp2Result = null;
  if (null != body) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", style: tmp.cardText, children: body };
    tmp2Result = tmp2(Text_Text.Text, obj6);
  }
  items[1] = tmp2Result;
  items1 = [closure_24(metroImportAll, obj4), children];
  return sidebars(metroImportAll, obj);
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
    let tmp39Result;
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
    let iframeId;
    let combined;
    let closure_12;
    let closure_13;
    let closure_14;
    let closure_15;
    let top;
    let bottom;
    let left;
    let right;
    let tmp = applicationId;
    let tmp2 = frameSurface;
    let obj = applicationId(frameSurface[19]);
    const conjureControlActive = obj.useConjureControlActive(projectId);
    let obj2 = flag;
    const items = [projectId, visible];
    const active = closure_15(projectId).active;
    const effect = flag.useEffect(() => () => closure_14(projectId), items);
    const tmp5 = closure_25();
    let obj3 = applicationId(frameSurface[20]);
    const items1 = [top];
    const stateFromStores = obj3.useStateFromStores(items1, () => {
      const obj = conjurePreviewSurface;
      return obj.getConjurePreviewGuildId(ConjureProjectStore.getProject(projectId));
    });
    const items2 = [stateFromStores, frameSurface];
    const memo = flag.useMemo(() => {
      const obj = conjurePreviewSurface;
      return obj.getConjurePreviewSurface(stateFromStores, frameSurface);
    }, items2);
    const tmp9 = projectId(frameSurface[22])(applicationId, memo);
    let closure_9 = tmp9;
    let tmp10 = null;
    if (null != tmp9) {
      tmp10 = null;
      if (isLaunched(tmp9)) {
        tmp10 = tmp9;
      }
    }
    iframeId = undefined;
    if (tmp10 != null) {
      iframeId = tmp10.data.iframeId;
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
    const tmp16 = visible(obj2.useState(null), 2);
    closure_12 = tmp18;
    const first = tmp16[0];
    const tmp19 = visible(obj2.useState(combined), 2);
    const tmp15 = visible;
    if (tmp19[0] !== combined) {
      tmp19[1](combined);
      tmp16[1](null);
    }
    closure_13 = tmp22;
    const tmpResult = tmp(tmp2[24]);
    const application = tmpResult.useApplication(applicationId);
    const data = application.data;
    let tmp24 = flag2;
    const isLoading = application.isLoading;
    if (flag2) {
      tmp24 = null != data;
    }
    if (tmp24) {
      const tmpResult3 = tmp(tmp2[25]);
      tmp24 = !tmpResult3.isEmbeddedApplication(data);
    }
    let tmp25 = tmp24;
    if (!tmp25) {
      tmp25 = flag2 && null == data && isLoading;
    }
    closure_14 = tmp25;
    const tmp15Result = tmp15(obj2.useState(false), 2);
    closure_15 = tmp15Result[1];
    const first1 = tmp15Result[0];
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
          return { value: "JSON", done: "JSON" };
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
              closure_15(true);
              frameSurface = 1;
              c1 = 2;
              c3 = 1;
              const obj5 = { value: obj2.fetchConjureApplication(applicationId), done: false };
              obj2 = tmp(frameSurface[26]);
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
            closure_128_15(false);
            c3 = 3;
            return { value: "JSON", done: "JSON" };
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
    const items5 = [applicationId, first === combined, tmp9, tmp25, launch, combined, flag2, memo];
    const effect2 = obj2.useEffect(() => {
      const tmp = closure_14;
      if (!tmp) {
        const tmp2 = closure_13;
        if (!tmp2) {
          if (null == closure_9) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              const obj = leaveFrame;
              obj.leaveFrame(mainFrame.id);
            }
            const obj3 = { applicationId, surface: memo, launch, showErrorModal: !flag2 };
            const obj2 = FramesActionCreatorsDefault;
            const launchFrameResult = obj2.launchFrame(obj3);
            launchFrameResult.catch(() => closure_1_12(combined));
          }
        }
      }
    }, items5);
    const insets = tmp8(tmp2[29])().insets;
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
    const tmp8Result = projectId(tmp2[31]);
    if (tmp10 != null) {
      applicationId1 = tmp10.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp8Result(applicationId1);
    if (null != tmp10) {
      let obj4 = { style: tmp5.frame, children: items8 };
      let obj5 = { projectId, active: conjureControlActive, visible, children: items7 };
      const obj6 = { frameId: tmp10.id, level: tmp(tmp2[34]).FrameStackLevel.WithinAppContent, presentation: memo1, spinnerWhileLoading: tmpResult4.isConjurePreviewSurface(tmp10.surface) };
      const tmp8Result3 = projectId(tmp2[32]);
      const tmp8Result4 = projectId(tmp2[33]);
      tmpResult4 = tmp(tmp2[21]);
      items7 = [closure_23(tmp8Result4, obj6), ];
      let tmp44Result = null;
      const tmp42 = memo;
      if (visible) {
        tmp44Result = null;
        if (active) {
          tmp44Result = null;
          if (!conjureControlActive) {
            const obj7 = { projectId };
            tmp44Result = tmp44(tmp8(tmp2[35]), obj7);
          }
        }
      }
      items7[1] = tmp44Result;
      items8 = [closure_24(tmp8Result3, obj5), ];
      let tmp44Result2 = null;
      if (visible) {
        tmp44Result2 = null;
        if (context) {
          tmp44Result2 = tmp44(HoldSwipeExit, {});
        }
      }
      items8[1] = tmp44Result2;
      tmp39Result = tmp41(tmp42, obj4);
    } else {
      if (first !== combined) {
        if (!tmp24) {
          const obj8 = { style: tmp5.centered, children: closure_23(flag2, {}) };
          tmp39Result = closure_23(memo, obj8);
        }
      }
      const obj9 = { title: intl.string(projectId(tmp2[37]).lTPbnG), body: intl2.string(projectId(tmp2[37]).e6GiAZ), children: closure_23(Button, obj10) };
      intl = tmp(tmp2[36]).intl;
      intl2 = tmp(tmp2[36]).intl;
      obj10 = { variant: "primary", size: "sm", text: intl3.string(projectId(tmp2[37])["WFJ/vb"]), onPress: fn, loading: first1 };
      Button = tmp(tmp2[38]).Button;
      intl3 = tmp(tmp2[36]).intl;
      const tmp40 = StatusCard;
      if (!tmp24) {
        fn = () => closure_12(null);
      }
      tmp39Result = tmp39(tmp40, obj9);
    }
    return tmp39Result;
  }
}
function PreviewWidget(applicationId) {
  let id;
  let intl;
  let intl2;
  let items2;
  let obj5;
  let tmp10Result;
  applicationId = applicationId.applicationId;
  const revoked = applicationId.revoked;
  const tmp = closure_25();
  const tmp4 = UserProfileSharedStylesDefault();
  const tmp5 = useThemeDefault();
  let obj = applicationId(9548);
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
    const obj3 = { title: intl.string(_modDef4284["08U+YO"]), body: intl2.string(_modDef4284.pKBfrc) };
    intl = tmp6(1112).intl;
    intl2 = tmp6(1112).intl;
    tmp10Result = tmp10(StatusCard, obj3);
  } else {
    const obj4 = { contentContainerStyle: tmp.widget, children: closure_23(UserProfileApplicationWidgetCardDefault, obj5) };
    obj5 = { userId: stateFromStores, widget: memo, rendererProps: tmp9, cardStyle: items2 };
    items2 = [tmp4.card, ];
    const obj6 = { backgroundColor: containerBackground };
    items2[1] = obj6;
    tmp10Result = tmp10(closure_7, obj4);
  }
  return tmp10Result;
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
  let tmp = closure_25();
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
        let obj = projectId(c2[45]);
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
      obj.preload(closure_21, tmp);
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
    const obj3 = { title: intl.string(previewApplicationId(4284)["VP/O8s"]), body: intl2.string(previewApplicationId(4284).Sl9ITD), children: closure_23(Button, obj4) };
    intl = tmp7(1112).intl;
    intl2 = tmp7(1112).intl;
    obj4 = { variant: "secondary", size: "sm", text: intl3.string(projectId(1112).t["5911Lb"]), onPress: callback };
    Button = tmp7(5699).Button;
    intl3 = tmp7(1112).intl;
    tmp28Result = closure_23(StatusCard, obj3);
  } else if (null == stateFromStores) {
    const obj5 = { style: tmp.centered, children: closure_23(closure_6, {}) };
    tmp28Result = closure_23(stateFromStores1, obj5);
  } else {
    const obj6 = { style: tmp.dm, children: items8 };
    const obj7 = { guildId, channelId: stateFromStores.id, chatInputRef: tmp19, screenIndex: "conjure-preview", alwaysRespectKeyboard: true, disableGradient: true };
    items8 = [closure_23(previewApplicationId(11841), obj7, stateFromStores.id), ];
    let tmp30Result = null;
    const tmp28 = closure_24;
    const tmp29 = stateFromStores1;
    const tmp30 = closure_23;
    const tmp7Result4 = projectId(1380);
    if (tmp7Result4.isAndroid()) {
      tmp30Result = tmp30(tmp7(18699).PortalKeyboardRenderer, { portal: true });
    }
    items8[1] = tmp30Result;
    tmp28Result = tmp28(tmp29, obj6);
  }
  return tmp28Result;
}
let react = react_mod;
({ ActivityIndicator: metroRequire, ScrollView: metroImportDefault, View: metroImportAll } = react_native);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
({ AnalyticsObjects: closure_17, AnalyticsObjectTypes: closure_18, AnalyticsSections: closure_19, AppStates: closure_20, ME: closure_21 } = Constants);
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_23, jsxs: closure_24 } = Fragment);
let createStyles = createStyles_mod;
let obj = { frame: { flex: 1 }, centered: obj2, settling: obj3, card: { alignSelf: "stretch" }, cardBody: obj4, cardCopy: obj5, cardText: { textAlign: "center" }, widget: obj6, dm: { flex: 1 } };
obj2 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
obj4 = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj6 = { padding: nativeDefault.space.PX_16 };
let closure_25 = createStyles(obj);
let context = react.createContext(false);
let result = size.fileFinishedImporting("modules/conjure/preview/native/ConjureNativePreview.tsx");

export default function ConjureNativePreview(arg0) {
  let Stack;
  let availability;
  let botInstall;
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
  let intl7;
  let intl8;
  let intl9;
  let items;
  let items1;
  let mode;
  let moveSettling;
  let obj5;
  let obj6;
  let previewApplicationId;
  let projectId;
  let widgetApplicationId;
  ({ projectId, previewApplicationId, mode, widgetApplicationId, botInstall, moveSettling } = arg0);
  ({ availability, frameSurface, frameLaunchParams, frameHostAvailable } = arg0);
  const tmp = closure_25();
  if (null != botInstall) {
    let obj4;
    const obj2 = { variant: "primary", size: "sm", text: intl6.string(_modDef4284.RGeB11), onPress: null, loading: null };
    const Button = components_Button_Button.Button;
    intl6 = intl12.intl;
    ({ onAddBot: obj8.onPress, loading: obj8.loading } = botInstall);
    const tmp31 = sidebars(Button, obj2);
    const agentPrompt = botInstall.agentPrompt;
    const tmp32 = StatusCard;
    if (null == agentPrompt) {
      const obj3 = { title: intl7.string(_modDef4284.xlEjZ8), body: intl8.string(_modDef4284["4ByPbd"]), children: tmp31 };
      intl7 = tmp28(1112).intl;
      intl8 = tmp28(1112).intl;
      obj4 = obj3;
    } else {
      obj4 = { title: intl9.string(_modDef4284.sRzJdk), body: intl10.formatToPlainString(_modDef4284.cbU1iq, obj5), children: closure_24(Stack, obj6) };
      intl9 = tmp28(1112).intl;
      intl10 = tmp28(1112).intl;
      obj5 = { reason: agentPrompt.reason };
      obj6 = { direction: "horizontal", spacing: nativeDefault.space.PX_8, children: items };
      Stack = tmp28(6173).Stack;
      items = [tmp31, ];
      const obj7 = { variant: "secondary", size: "sm", text: intl11.string(_modDef4284.Vmb0K4), onPress: agentPrompt.onSkip, disabled: botInstall.loading };
      const Button2 = tmp28(5699).Button;
      intl11 = tmp28(1112).intl;
      items[1] = sidebars(Button2, obj7);
    }
    return sidebars(tmp32, obj4);
  }
  if ("settling" === moveSettling) {
    const obj9 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: items1 };
    items1 = [sidebars(metroRequire, {}), ];
    const obj10 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: intl5.string(_modDef4284["+1Em5x"]) };
    const Text = Text_Text.Text;
    intl5 = intl12.intl;
    items1[1] = sidebars(Text, obj10);
    return closure_24(metroImportAll, obj9);
  } else if ("frame" === mode) {
    let tmp13Result;
    if (frameHostAvailable) {
      const obj11 = { applicationId: previewApplicationId, projectId, frameSurface, launch: frameLaunchParams, visible: true, moved: "settled" === moveSettling };
      tmp13Result = tmp13(PreviewFrame, obj11);
    } else {
      const obj12 = { title: intl3.string(_modDef4284["7k4GyN"]), body: intl4.string(_modDef4284.zdIy3R) };
      intl3 = intl12.intl;
      intl4 = intl12.intl;
      tmp13Result = tmp13(StatusCard, obj12);
    }
    return tmp13Result;
  } else if ("widget" === mode) {
    let tmp10 = null;
    if (null != widgetApplicationId) {
      const obj13 = { applicationId: widgetApplicationId, revoked: "unavailable-authorization-revoked" === availability.profileState };
      tmp10 = sidebars(PreviewWidget, obj13);
    }
    return tmp10;
  } else if ("bot" === mode) {
    const obj25 = { projectId, previewApplicationId };
    return sidebars(PreviewBot, obj25);
  } else if ("overlay" === mode) {
    return null;
  } else if (null === mode) {
    const obj = { title: intl.string(_modDef4284["7k4GyN"]), body: intl2.string(_modDef4284.zdIy3R) };
    intl = intl12.intl;
    intl2 = intl12.intl;
    return sidebars(StatusCard, obj);
  }
};
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
