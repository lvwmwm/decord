// Module ID: 19670
// Function ID: 19671
// Name: ConjureNativePreview
// Dependencies: [5, 32, 19, 17, 5579, 502, 5250, 5577, 2127, 19624, 5552, 8006, 1071, 5580, 21, 5398, 575, 7025, 5926, 19671, 8039, 504, 8010, 14467, 8070, 7836, 2160, 7990, 8040, 10110, 7519, 5355, 19672, 13064, 1114, 4499, 5940, 15302, 19673, 13068, 12319, 19675, 19677, 9075, 6215, 8984, 8046, 15644, 15631, 19678, 11049, 8192, 7778, 12250, 1383, 19680, 11051, 8141, 5553, 2]
// Exports: default

// Module 19670 (ConjureNativePreview)
import nativeDefault from "native" /* 575 */;
import intl9 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import Text_Text from "Text/Text" /* 5926 */;
import components_Button_Button from "components/Button/Button" /* 5940 */;
import useThemeDefault from "useTheme" /* 6215 */;
import Card_Card from "Card/Card" /* 7025 */;
import ReadStateActionCreators from "ReadStateActionCreators" /* 7778 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 8010 */;
import leaveFrame from "leaveFrame" /* 8040 */;
import UserProfileApplicationWidgetTypes from "UserProfileApplicationWidgetTypes" /* 8046 */;
import ConjurePlatformUtils from "ConjurePlatformUtils" /* 8070 */;
import ChannelActionCreatorsDefault from "ChannelActionCreators" /* 8192 */;
import UserProfileSharedStylesDefault from "UserProfileSharedStyles" /* 9075 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10110 */;
import conjurePausedPreviewViews from "conjurePausedPreviewViews" /* 11051 */;
import restartFrames from "restartFrames" /* 15302 */;
import UserProfileApplicationWidgetCardDefault from "UserProfileApplicationWidgetCard" /* 15631 */;
import useEdgeOnlySwipeExitDefault from "useEdgeOnlySwipeExit" /* 19671 */;
import getInlineFramePresentationDefault from "getInlineFramePresentation" /* 19672 */;
import useConjureAuthorizePreviewWidgetDefault from "useConjureAuthorizePreviewWidget" /* 19677 */;
import ConjureProfileWidgetActionButtonDefault from "ConjureProfileWidgetActionButton" /* 19678 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import FramesStore from "FramesStore" /* 5579 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import conjureDesignFeedbackStore from "conjureDesignFeedbackStore" /* 19624 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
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
    let tmp53Result;
    let tmpResult6;
    applicationId = applicationId.applicationId;
    const projectId = applicationId.projectId;
    let frameSurface = applicationId.frameSurface;
    const launch = applicationId.launch;
    const visible = applicationId.visible;
    let flag = applicationId.canLaunch;
    if (flag === undefined) {
      flag = true;
    }
    const onLoadEnd = applicationId.onLoadEnd;
    let flag2 = applicationId.headerVisible;
    if (flag2 === undefined) {
      flag2 = true;
    }
    let flag3 = applicationId.moved;
    if (flag3 === undefined) {
      flag3 = false;
    }
    let memo;
    let closure_13;
    let closure_14;
    let combined;
    let closure_17;
    let closure_18;
    let closure_19;
    let closure_20;
    let closure_21;
    let iframeId;
    isLaunched = undefined;
    let closure_24;
    let closure_25;
    closure_26 = undefined;
    let closure_27;
    let top;
    let left;
    let right;
    let c31;
    let tmp = applicationId;
    let tmp2 = frameSurface;
    let obj = applicationId(frameSurface[20]);
    const conjureControlActive = obj.useConjureControlActive(projectId);
    let obj2 = flag;
    const items = [projectId, visible];
    const active = iframeId(projectId).active;
    const effect = flag.useEffect(() => () => closure_14(projectId), items);
    const tmp5 = closure_26();
    let obj3 = applicationId(frameSurface[21]);
    const items1 = [combined];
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
    closure_13 = tmp10;
    let tmp11 = null;
    if (isLaunched(tmp10)) {
      tmp11 = tmp10;
    }
    closure_14 = tmp11;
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
    const tmp15 = visible;
    let tmp16 = visible(obj2.useState(null), 2);
    closure_17 = tmp18;
    const first = tmp16[0];
    const tmp19 = visible(obj2.useState(combined), 2);
    if (tmp19[0] !== combined) {
      tmp19[1](combined);
      tmp16[1](null);
    }
    closure_18 = tmp22;
    const tmpResult = tmp(tmp2[25]);
    const application = tmpResult.useApplication(applicationId);
    const data = application.data;
    let tmp24 = flag3;
    const isLoading = application.isLoading;
    if (flag3) {
      tmp24 = null != data;
    }
    if (tmp24) {
      const tmpResult4 = tmp(tmp2[26]);
      tmp24 = !tmpResult4.isEmbeddedApplication(data);
    }
    closure_19 = tmp24;
    let pageLoaded;
    if (tmp11 != null) {
      pageLoaded = tmp11.data.pageLoaded;
    }
    closure_20 = tmp26;
    closure_21 = tmp27;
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
    isLaunched = tmp15Result[1];
    let tmp32 = tmp22;
    const first1 = tmp15Result[0];
    if (first !== combined) {
      tmp32 = tmp24;
    }
    if (!tmp32) {
      tmp32 = null != tmp29 && first1 === tmp29;
    }
    closure_24 = tmp32;
    const items4 = [conjureControlActive, tmp29];
    const effect2 = obj2.useEffect(() => {
      let closure_0;
      if (null != iframeId) {
        const tmp = conjureControlActive;
        if (!tmp) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => closure_1_23(iframeId), 30000);
          return () => clearTimeout(closure_0);
        }
      }
    }, items4);
    const items5 = [onLoadEnd, true === pageLoaded, tmp32];
    const effect3 = obj2.useEffect(() => {
      const tmp = closure_20;
      if (tmp) {
        if (onLoadEnd != null) {
          tmp6("loaded");
        }
      } else {
        const tmp2 = closure_24;
        if (tmp2) {
          if (onLoadEnd != null) {
            tmp3("failed");
          }
        }
      }
    }, items5);
    if (!tmp24) {
      tmp24 = flag3 && null == data && isLoading;
    }
    closure_25 = tmp24;
    const tmp15Result2 = tmp15(obj2.useState(false), 2);
    closure_26 = tmp15Result2[1];
    const first2 = tmp15Result2[0];
    const items6 = [applicationId];
    closure_27 = obj2.useCallback(launch(function*(arg0, value) {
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
          return { value: "JSON", done: null };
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
              closure_26(true);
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
            closure_128_26(false);
            c3 = 3;
            return { value: "JSON", done: null };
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
    const items7 = [applicationId, flag, tmp22, tmp10, tmp24, launch, combined, flag3, memo, null != onLoadEnd];
    const effect4 = obj2.useEffect(() => {
      let tmp16;
      const tmp = flag;
      if (tmp) {
        const tmp2 = closure_25;
        if (!tmp2) {
          const tmp3 = closure_18;
          if (!tmp3) {
            if (null == closure_13) {
              const mainFrame = FramesStore.getMainFrame();
              if (null != mainFrame) {
                const obj = leaveFrame;
                obj.leaveFrame(mainFrame.id);
              }
              const obj2 = { applicationId, surface: memo, launch: tmp16, showErrorModal: !flag3 };
              const launchFrame = FramesActionCreatorsDefault.launchFrame;
              FramesActionCreatorsDefault;
              if (closure_21) {
                const obj3 = { waitForPreviewContent: tmp14 };
                const merged = Object.assign(tmp15);
                tmp16 = obj3;
              } else {
                tmp16 = tmp15;
              }
              const launchFrameResult = launchFrame(obj2);
              launchFrameResult.catch(() => closure_1_17(combined));
            }
          }
        }
      }
    }, items7);
    context = obj2.useContext(top);
    const insets = tmp9(tmp2[30])().insets;
    top = insets.top;
    left = insets.left;
    right = insets.right;
    let isDuoResult = context;
    if (!isDuoResult) {
      const tmpResult5 = tmp(tmp2[31]);
      isDuoResult = tmpResult5.isDuo();
    }
    c31 = isDuoResult;
    const items8 = [top, left, right, isDuoResult, flag2];
    const memo1 = obj2.useMemo(() => {
      let num;
      let num2;
      const rect = { top, bottom: 0, left: num, right: num2 };
      num = 0;
      const tmp = getInlineFramePresentationDefault;
      if (!c31) {
        num = left;
      }
      num2 = 0;
      if (!c31) {
        num2 = right;
      }
      return tmp(rect, flag2);
    }, items8);
    let applicationId1;
    const tmp9Result = projectId(tmp2[33]);
    if (tmp11 != null) {
      applicationId1 = tmp11.applicationId;
    }
    if (applicationId1 == null) {
      applicationId1 = null;
    }
    tmp9Result(applicationId1);
    let tmp46 = null;
    if (tmp32) {
      let obj4 = { title: intl.string(tmp9(tmp2[35]).lTPbnG), body: intl2.string(tmp9(tmp2[35]).e6GiAZ), children: closure_24(Button, obj5) };
      intl = tmp(tmp2[34]).intl;
      intl2 = tmp(tmp2[34]).intl;
      obj5 = {
        variant: "primary",
        size: "sm",
        text: intl3.string(tmp9(tmp2[35])["WFJ/vb"]),
        onPress() {
            const tmp = closure_19;
            if (tmp) {
              closure_27();
            } else if (null != closure_14) {
              const obj = restartFrames;
              obj.restartFrame(tmp2, { refresh: true });
            } else {
              closure_17(null);
            }
          },
        loading: first2
      };
      Button = tmp(tmp2[36]).Button;
      intl3 = tmp(tmp2[34]).intl;
      tmp46 = closure_24(closure_27, obj4);
    }
    if (null != tmp11) {
      const obj6 = { style: tmp5.frame, children: items10 };
      const obj7 = { projectId, active: conjureControlActive, visible, children: items9 };
      const obj8 = { frameId: tmp11.id, level: tmp(tmp2[40]).FrameStackLevel.WithinAppContent, presentation: memo1, spinnerWhileLoading: tmpResult6.isConjurePreviewSurface(tmp11.surface) };
      const tmp9Result3 = projectId(tmp2[38]);
      const tmp9Result4 = projectId(tmp2[39]);
      tmpResult6 = tmp(tmp2[22]);
      items9 = [closure_24(tmp9Result4, obj8), , ];
      let tmp56Result = null;
      if (visible) {
        tmp56Result = null;
        if (active) {
          tmp56Result = null;
          if (!conjureControlActive) {
            const obj9 = { projectId };
            tmp56Result = tmp56(tmp9(tmp2[41]), obj9);
          }
        }
      }
      items9[1] = tmp56Result;
      let tmp56Result3 = null;
      if (null != tmp46) {
        const obj10 = { style: tmp5.recovery, children: tmp46 };
        tmp56Result3 = tmp56(tmp54, obj10);
      }
      items9[2] = tmp56Result3;
      items10 = [closure_25(tmp9Result3, obj7), ];
      let tmp56Result4 = null;
      if (visible) {
        tmp56Result4 = null;
        if (context) {
          tmp56Result4 = tmp56(left, {});
        }
      }
      items10[1] = tmp56Result4;
      tmp53Result = tmp53(tmp54, obj6);
    } else {
      tmp53Result = tmp46;
      if (null == tmp46) {
        const obj11 = { style: tmp5.centered, children: closure_24(onLoadEnd, {}) };
        tmp53Result = closure_24(flag3, obj11);
      }
    }
    return tmp53Result;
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
  const obj = { title: intl.string(_modDef4499.HSmn1d), body: intl2.string(_modDef4499["5ptUPz"]), children: items };
  ({ pending, failed, authorize } = useConjureAuthorizePreviewWidgetDefault(projectId, applicationId));
  useConjureAuthorizePreviewWidgetDefault(projectId, applicationId);
  intl = intl9.intl;
  intl2 = intl9.intl;
  const obj2 = { variant: "primary", size: "sm", text: intl3.string(_modDef4499.vYIlne), loading: pending, onPress: authorize };
  const Button = components_Button_Button.Button;
  intl3 = intl9.intl;
  items = [closure_24(Button, obj2), ];
  let tmp8Result = null;
  const tmp5 = closure_25;
  const tmp6 = StatusCard;
  const tmp8 = closure_24;
  if (failed) {
    const obj3 = { variant: "body-sm/normal", color: "text-feedback-critical", style: tmp.cardText, accessibilityRole: "alert", children: intl4.string(_modDef4499.UWeNpn) };
    const Text = tmp7(5926).Text;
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
  let obj = applicationId(8984);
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
    const obj3 = { title: intl.string(_modDef4499["08U+YO"]), body: intl2.string(_modDef4499.pKBfrc) };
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
        let obj = projectId(c2[50]);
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
    const obj3 = { title: intl.string(previewApplicationId(4499)["VP/O8s"]), body: intl2.string(previewApplicationId(4499).Sl9ITD), children: closure_24(Button, obj4) };
    intl = tmp7(1114).intl;
    intl2 = tmp7(1114).intl;
    obj4 = { variant: "secondary", size: "sm", text: intl3.string(projectId(1114).t["5911Lb"]), onPress: callback };
    Button = tmp7(5940).Button;
    intl3 = tmp7(1114).intl;
    tmp28Result = closure_24(StatusCard, obj3);
  } else if (null == stateFromStores) {
    const obj5 = { style: tmp.centered, children: closure_24(closure_6, {}) };
    tmp28Result = closure_24(stateFromStores1, obj5);
  } else {
    const obj6 = { style: tmp.dm, children: items8 };
    const obj7 = { guildId, channelId: stateFromStores.id, chatInputRef: tmp19, screenIndex: "conjure-preview", alwaysRespectKeyboard: true, disableGradient: true, hideSafeAreaBottom: true };
    items8 = [closure_24(previewApplicationId(12250), obj7, stateFromStores.id), ];
    let tmp30Result = null;
    const tmp28 = closure_25;
    const tmp29 = stateFromStores1;
    const tmp30 = closure_24;
    const tmp7Result4 = projectId(1383);
    if (tmp7Result4.isAndroid()) {
      tmp30Result = tmp30(tmp7(19680).PortalKeyboardRenderer, { portal: true });
    }
    items8[1] = tmp30Result;
    tmp28Result = tmp28(tmp29, obj6);
  }
  return tmp28Result;
}
function PausedPreview(onResume) {
  let PlayIcon;
  let intl;
  let intl2;
  let intl3;
  let obj4;
  let tmp4Result;
  onResume = onResume.onResume;
  const projectId = onResume.projectId;
  const obj = conjurePausedPreviewViews;
  const conjurePausedPreviewView = obj.useConjurePausedPreviewView(projectId);
  const obj2 = { title: intl.string(_modDef4499.MMWEH2), body: intl2.string(_modDef4499.iKSu55), children: tmp4Result };
  intl = intl9.intl;
  intl2 = intl9.intl;
  tmp4Result = null;
  const tmp5 = StatusCard;
  if (null != onResume) {
    const obj3 = { variant: "primary", size: "sm", icon: closure_24(PlayIcon, obj4), text: intl3.string(_modDef4499.ZKd2Cw), onPress: onResume };
    const Button = tmp(5940).Button;
    obj4 = { size: "xs", color: nativeDefault.colors.TEXT_OVERLAY_LIGHT };
    PlayIcon = tmp(8141).PlayIcon;
    intl3 = tmp(1114).intl;
    tmp4Result = tmp4(Button, obj3);
  }
  return closure_24(tmp5, obj2);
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
  let paused;
  let previewApplicationId;
  let string2;
  let tmp15Result;
  let waitingForPreviewBot;
  let widgetApplicationId;
  projectId = projectId.projectId;
  ({ previewApplicationId, mode, availability, widgetApplicationId, botInstall, moveSettling, paused } = projectId);
  ({ frameSurface, frameLaunchParams, frameHostAvailable, waitingForPreviewBot } = projectId);
  if (paused === undefined) {
    paused = false;
  }
  const onResume = projectId.onResume;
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
        const obj4 = { title: intl.string(_modDef4499.xlEjZ8), body: intl2.string(_modDef4499["4ByPbd"]), children: closure_24(Button, obj5) };
        intl = tmp2(1114).intl;
        let tmp9 = importDefault;
        intl2 = tmp2(1114).intl;
        obj5 = { variant: "primary", size: "sm", text: intl3.string(_modDef4499.RGeB11), onPress: null, loading: null };
        Button = tmp2(5940).Button;
        intl3 = tmp2(1114).intl;
        ({ onAddBot: obj3.onPress, loading: obj3.loading } = botInstall);
        return closure_24(StatusCard, obj4);
      }
    }
    if ("settling" === moveSettling) {
      const obj6 = { style: tmp.settling, accessibilityRole: "progressbar", accessible: true, children: items2 };
      items2 = [closure_24(closure_6, {}), ];
      const obj7 = { variant: "body-md/normal", color: "text-muted", style: tmp.cardText, children: intl8.string(_modDef4499["+1Em5x"]) };
      const Text = tmp2(5926).Text;
      intl8 = tmp2(1114).intl;
      items2[1] = closure_24(Text, obj7);
      return closure_25(closure_8, obj6);
    } else if ("frame" === mode) {
      let tmp25Result2;
      if (frameHostAvailable) {
        let tmp25Result;
        if (paused) {
          const obj8 = { projectId, onResume };
          tmp25Result = tmp25(PausedPreview, obj8);
        } else {
          const obj9 = { applicationId: previewApplicationId, projectId, frameSurface, launch: frameLaunchParams, visible: true, moved: "settled" === moveSettling };
          tmp25Result = tmp25(PreviewFrame, obj9);
        }
        tmp25Result2 = tmp25Result;
      } else {
        const obj10 = { title: intl6.string(_modDef4499["7k4GyN"]), body: intl7.string(_modDef4499.zdIy3R) };
        intl6 = tmp2(1114).intl;
        intl7 = tmp2(1114).intl;
        tmp25Result2 = tmp25(StatusCard, obj10);
      }
      return tmp25Result2;
    } else if ("widget" === mode) {
      let tmp19 = null;
      if (null != widgetApplicationId) {
        let tmp22;
        if ("unavailable-not-authorized" === availability.profileState) {
          const obj11 = { projectId, applicationId: widgetApplicationId };
          tmp22 = closure_24(PreviewWidgetAuthorize, obj11);
        } else {
          const obj12 = { projectId, applicationId: widgetApplicationId, revoked: "unavailable-authorization-revoked" === availability.profileState };
          tmp22 = closure_24(PreviewWidget, obj12);
        }
        tmp19 = tmp22;
      }
      return tmp19;
    } else if ("bot" === mode) {
      const obj13 = { projectId, previewApplicationId };
      return closure_24(PreviewBot, obj13);
    } else if ("overlay" === mode) {
      return null;
    } else if (null === mode) {
      let JZvIcM;
      let tmp15;
      const intl4 = tmp2(1114).intl;
      const string = intl4.string;
      const tmp13 = _modDef4499;
      const tmp10 = closure_24;
      const tmp11 = StatusCard;
      if (stateFromStores) {
        JZvIcM = tmp13.JZvIcM;
        tmp15 = tmp12;
      } else {
        JZvIcM = tmp13["7k4GyN"];
        tmp15 = tmp12;
      }
      const obj25 = { title: string(JZvIcM), body: string2(stateFromStores ? tmp15Result.VXcQmF : tmp15Result.zdIy3R) };
      const intl5 = tmp2(1114).intl;
      string2 = intl5.string;
      tmp15Result = tmp15(4499);
      return tmp10(tmp11, obj25);
    }
  }
};
export const ConjureBuilderInlineContext = context;
export { PreviewFrame };
