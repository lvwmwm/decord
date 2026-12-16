// Module ID: 19360
// Function ID: 19361
// Name: ConjureNativePreview
// Dependencies: [5, 32, 19, 17, 5500, 502, 5162, 5498, 2125, 19258, 5489, 7897, 1071, 5501, 21, 5310, 575, 1635, 5822, 1382, 6929, 5831, 19361, 15281, 504, 7900, 14809, 7966, 7738, 2158, 7884, 7921, 9992, 7423, 19362, 19363, 1114, 4451, 5845, 14816, 19364, 19366, 16587, 19368, 19371, 8961, 6120, 8870, 7927, 15197, 15142, 19372, 7964, 8089, 7682, 11757, 19374, 5490, 2]
// Exports: default

// Module 19360 (ConjureNativePreview)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1114 */;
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
import FramesActionCreatorsDefault from "FramesActionCreators" /* 9992 */;
import restartFrames from "restartFrames" /* 14816 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15142 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 19361 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19362 */;
import useConjureAuthorizePreviewWidgetDefault from "useConjureAuthorizePreviewWidget" /* 19371 */;
import ConjureProfileWidgetActionButtonDefault from "ConjureProfileWidgetActionButton" /* 19372 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5500 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import ReadStateStore from "ReadStateStore" /* 5498 */;
import AppStateStore from "AppStateStore" /* 2125 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19258 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c1, c3, dependencyMap;

let StyleSheet;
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
let obj7;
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
    let closure_23;
    let intl;
    let intl2;
    let intl3;
    let items10;
    let items9;
    let obj5;
    let tmp52Result;
    let tmpResult4;
    applicationId = applicationId.applicationId;
    const projectId = applicationId.projectId;
    let frameSurface = applicationId.frameSurface;
    const launch = applicationId.launch;
    const visible = applicationId.visible;
    const onLoadEnd = applicationId.onLoadEnd;
    let flag = applicationId.headerVisible;
    if (flag === undefined) {
      flag = true;
    }
    let flag2 = applicationId.moved;
    if (flag2 === undefined) {
      flag2 = false;
    }
    let memo;
    let closure_12;
    let closure_13;
    let combined;
    let closure_16;
    let closure_17;
    let closure_18;
    let closure_19;
    let closure_20;
    let iframeId;
    let closure_22;
    isLaunched = undefined;
    let closure_24;
    let closure_25;
    closure_26 = undefined;
    let top;
    let left;
    let right;
    let tmp = applicationId;
    let tmp2 = frameSurface;
    let obj = applicationId(frameSurface[23]);
    const conjureControlActive = obj.useConjureControlActive(projectId);
    let obj2 = onLoadEnd;
    const items = [projectId, visible];
    const active = combined(projectId).active;
    const effect = onLoadEnd.useEffect(() => () => iframeId(projectId), items);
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
    closure_12 = tmp10;
    let tmp11 = null;
    if (isLaunched(tmp10)) {
      tmp11 = tmp10;
    }
    closure_13 = tmp11;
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
    let tmp15 = visible;
    const tmp16 = visible(obj2.useState(null), 2);
    closure_16 = tmp18;
    const first = tmp16[0];
    const tmp19 = visible(obj2.useState(combined), 2);
    if (tmp19[0] !== combined) {
      tmp19[1](combined);
      tmp16[1](null);
    }
    closure_17 = tmp22;
    const tmpResult = tmp(tmp2[28]);
    const application = tmpResult.useApplication(applicationId);
    const data = application.data;
    let tmp24 = flag2;
    const isLoading = application.isLoading;
    if (flag2) {
      tmp24 = null != data;
    }
    if (tmp24) {
      const tmpResult3 = tmp(tmp2[29]);
      tmp24 = !tmpResult3.isEmbeddedApplication(data);
    }
    closure_18 = tmp24;
    let pageLoaded;
    if (tmp11 != null) {
      pageLoaded = tmp11.data.pageLoaded;
    }
    closure_19 = tmp26;
    closure_20 = tmp27;
    let prop;
    if (tmp11 != null) {
      prop = tmp11.data.launch.waitForPreviewContent;
    }
    let tmp29 = null;
    if (prop) {
      tmp29 = iframeId;
    }
    iframeId = tmp29;
    const tmp15Result = tmp15(obj2.useState(null), 2);
    closure_22 = tmp15Result[1];
    let tmp32 = tmp22;
    const first1 = tmp15Result[0];
    if (first !== combined) {
      tmp32 = tmp24;
    }
    if (!tmp32) {
      tmp32 = null != tmp29 && first1 === tmp29;
    }
    isLaunched = tmp32;
    const items4 = [conjureControlActive, tmp29];
    const effect2 = obj2.useEffect(() => {
      let closure_0;
      if (null != iframeId) {
        const tmp = conjureControlActive;
        if (!tmp) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => closure_1_22(iframeId), 30000);
          return () => clearTimeout(closure_0);
        }
      }
    }, items4);
    const items5 = [onLoadEnd, true === pageLoaded, tmp32];
    const effect3 = obj2.useEffect(() => {
      const tmp = closure_19;
      if (tmp) {
        if (onLoadEnd != null) {
          tmp6("loaded");
        }
      } else {
        const tmp2 = closure_23;
        if (tmp2) {
          if (onLoadEnd != null) {
            tmp3("failed");
          }
        }
      }
    }, items5);
    if (!tmp24) {
      tmp24 = flag2 && null == data && isLoading;
    }
    closure_24 = tmp24;
    const tmp15Result2 = tmp15(obj2.useState(false), 2);
    closure_25 = tmp15Result2[1];
    const first2 = tmp15Result2[0];
    const items6 = [applicationId];
    closure_26 = obj2.useCallback(launch(function*(arg0, value) {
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
              closure_25(true);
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
            closure_128_25(false);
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
    }), items6);
    const items7 = [applicationId, first === combined, tmp10, tmp24, launch, combined, flag2, memo, null != onLoadEnd];
    const effect4 = obj2.useEffect(() => {
      let tmp15;
      const tmp = closure_24;
      if (!tmp) {
        const tmp2 = closure_17;
        if (!tmp2) {
          if (null == closure_12) {
            const mainFrame = FramesStore.getMainFrame();
            if (null != mainFrame) {
              const obj = leaveFrame;
              obj.leaveFrame(mainFrame.id);
            }
            const obj2 = { applicationId, surface: memo, launch: tmp15, showErrorModal: !flag2 };
            const launchFrame = FramesActionCreatorsDefault.launchFrame;
            FramesActionCreatorsDefault;
            if (closure_20) {
              const obj3 = { waitForPreviewContent: tmp13 };
              const merged = Object.assign(tmp14);
              tmp15 = obj3;
            } else {
              tmp15 = tmp14;
            }
            const launchFrameResult = launchFrame(obj2);
            launchFrameResult.catch(() => closure_1_16(combined));
          }
        }
      }
    }, items7);
    const insets = tmp9(tmp2[33])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    const items8 = [top, left, right, flag];
    const memo1 = obj2.useMemo(() => {
      const rect = { top, bottom: 0, left, right };
      return getInlineFramePresentationDefault(rect, flag);
    }, items8);
    context = obj2.useContext(left);
    let applicationId1;
    const tmp9Result = projectId(tmp2[35]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp9Result(applicationId1);
    let tmp45 = null;
    if (tmp32) {
      let obj4 = { title: intl.string(tmp9(tmp2[37]).lTPbnG), body: intl2.string(tmp9(tmp2[37]).e6GiAZ), children: closure_24(Button, obj5) };
      intl = tmp(tmp2[36]).intl;
      intl2 = tmp(tmp2[36]).intl;
      obj5 = {
        variant: "primary",
        size: "sm",
        text: intl3.string(tmp9(tmp2[37])["WFJ/vb"]),
        onPress() {
            const tmp = closure_18;
            if (tmp) {
              closure_26();
            } else if (null != closure_13) {
              const obj = restartFrames;
              obj.restartFrame(tmp2, { refresh: true });
            } else {
              closure_16(null);
            }
          },
        loading: first2
      };
      Button = tmp(tmp2[38]).Button;
      intl3 = tmp(tmp2[36]).intl;
      tmp45 = closure_24(top, obj4);
    }
    if (null != tmp11) {
      const obj6 = { style: tmp5.frame, children: items10 };
      const obj7 = { projectId, active: conjureControlActive, visible, children: items9 };
      const obj8 = { frameId: tmp11.id, level: tmp(tmp2[42]).FrameStackLevel.WithinAppContent, presentation: memo1, spinnerWhileLoading: tmpResult4.isConjurePreviewSurface(tmp11.surface) };
      const tmp9Result3 = projectId(tmp2[40]);
      const tmp9Result4 = projectId(tmp2[41]);
      tmpResult4 = tmp(tmp2[25]);
      items9 = [closure_24(tmp9Result4, obj8), , ];
      let tmp55Result = null;
      if (visible) {
        tmp55Result = null;
        if (active) {
          tmp55Result = null;
          if (!conjureControlActive) {
            const obj9 = { projectId };
            tmp55Result = tmp55(tmp9(tmp2[43]), obj9);
          }
        }
      }
      items9[1] = tmp55Result;
      let tmp55Result3 = null;
      if (null != tmp45) {
        const obj10 = { style: tmp5.recovery, children: tmp45 };
        tmp55Result3 = tmp55(tmp53, obj10);
      }
      items9[2] = tmp55Result3;
      items10 = [closure_25(tmp9Result3, obj7), ];
      let tmp55Result4 = null;
      if (visible) {
        tmp55Result4 = null;
        if (context) {
          tmp55Result4 = tmp55(right, {});
        }
      }
      items10[1] = tmp55Result4;
      tmp52Result = tmp52(tmp53, obj6);
    } else {
      tmp52Result = tmp45;
      if (null == tmp45) {
        const obj11 = { style: tmp5.centered, children: closure_24(flag, {}) };
        tmp52Result = closure_24(conjureControlActive, obj11);
      }
    }
    return tmp52Result;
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
  intl = intl9.intl;
  intl2 = intl9.intl;
  const obj2 = { variant: "primary", size: "sm", text: intl3.string(_modDef4451.vYIlne), loading: pending, onPress: authorize };
  const Button = components_Button_Button.Button;
  intl3 = intl9.intl;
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
        let obj = projectId(c2[52]);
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
    items9 = [closure_24(tmp2(11757), obj9, stateFromStores.id), ];
    let tmp32Result = null;
    const tmp30 = closure_25;
    const tmp31 = stateFromStores1;
    const tmp32 = closure_24;
    const tmp4Result6 = tmp4(1382);
    if (tmp4Result6.isAndroid()) {
      tmp32Result = tmp32(tmp4(19374).PortalKeyboardRenderer, { portal: true });
    }
    items9[1] = tmp32Result;
    tmp30Result = tmp30(tmp31, obj7);
  }
  return tmp30Result;
}
let react = react_mod;
({ ActivityIndicator: metroRequire, ScrollView: metroImportDefault, View: metroImportAll, StyleSheet } = react_native);
({ exitConjureDesignFeedback: closure_14, useConjureDesignFeedback: closure_15 } = conjureDesignFeedbackStore);
({ AnalyticsObjects: closure_18, AnalyticsObjectTypes: closure_19, AnalyticsSections: closure_20, AppStates: closure_21, ME: closure_22 } = Constants);
let isLaunched = FramesConstants.isLaunched;
({ jsx: closure_24, jsxs: closure_25 } = Fragment);
let createStyles = createStyles_mod;
let obj = { frame: { flex: 1 }, recovery: obj2, centered: obj3, settling: obj4, card: { alignSelf: "stretch" }, cardBody: obj5, cardCopy: obj6, cardText: { textAlign: "center" }, widget: obj7, dm: { flex: 1 } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
obj4 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
obj5 = { padding: nativeDefault.space.PX_16, alignItems: "center", gap: nativeDefault.space.PX_12 };
obj6 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj7 = { padding: nativeDefault.space.PX_16 };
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
        const obj4 = { title: intl.string(_modDef4451.xlEjZ8), body: intl2.string(_modDef4451["4ByPbd"]), children: closure_24(Button, obj5) };
        intl = tmp2(1114).intl;
        let tmp9 = importDefault;
        intl2 = tmp2(1114).intl;
        obj5 = { variant: "primary", size: "sm", text: intl3.string(_modDef4451.RGeB11), onPress: null, loading: null };
        Button = tmp2(5845).Button;
        intl3 = tmp2(1114).intl;
        ({ onAddBot: obj3.onPress, loading: obj3.loading } = botInstall);
        return closure_24(StatusCard, obj4);
      }
    }
    if ("settling" === moveSettling) {
      const obj6 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: items2 };
      items2 = [closure_24(closure_6, {}), ];
      const obj7 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: intl8.string(_modDef4451["+1Em5x"]) };
      const Text = tmp2(5831).Text;
      intl8 = tmp2(1114).intl;
      items2[1] = closure_24(Text, obj7);
      return closure_25(closure_8, obj6);
    } else if ("frame" === mode) {
      let tmp25Result;
      if (frameHostAvailable) {
        const obj8 = { applicationId: previewApplicationId, projectId, frameSurface, launch: frameLaunchParams, visible: true, moved: "settled" === moveSettling };
        tmp25Result = tmp25(PreviewFrame, obj8);
      } else {
        const obj9 = { title: intl6.string(_modDef4451["7k4GyN"]), body: intl7.string(_modDef4451.zdIy3R) };
        intl6 = tmp2(1114).intl;
        intl7 = tmp2(1114).intl;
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
      const intl4 = tmp2(1114).intl;
      const string = intl4.string;
      const tmp13 = _modDef4451;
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
      const intl5 = tmp2(1114).intl;
      string2 = intl5.string;
      tmp15Result = tmp15(4451);
      return tmp10(tmp11, obj23);
    }
  }
};
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
