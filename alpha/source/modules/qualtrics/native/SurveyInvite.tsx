// Module ID: 18895
// Function ID: 18896
// Name: SurveyInvite
// Dependencies: [32, 5, 19, 17, 5741, 11037, 502, 5515, 8099, 12025, 2125, 18852, 1071, 21, 5310, 575, 5481, 11012, 5484, 17326, 7064, 17339, 504, 11991, 17334, 17338, 7415, 5319, 6927, 17955, 1114, 2200, 8178, 7011, 18021, 1245, 1272, 1259, 5878, 18896, 2126, 5880, 18899, 2364, 18901, 18902, 2]
// Exports: default

// Module 18895 (SurveyInvite)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import _modDef2200 from "module_2200" /* 2200 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5319 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import Types from "Types" /* 5880 */;
import SurveyActionCreators from "SurveyActionCreators" /* 18021 */;
import SurveyInviteStore from "SurveyInviteStore" /* 18852 */;
import CUJSurveyCardExperimentDefault from "CUJSurveyCardExperiment" /* 18902 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5741 */;
import NativeMenuStore from "NativeMenuStore" /* 11037 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5515 */;
import SurveyStore from "SurveyStore" /* 8099 */;
import AlertStore from "AlertStore" /* 12025 */;
import AppStateStore from "AppStateStore" /* 2125 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c5, c6, dependencyMap, importDefault;

let closure_15;
let closure_16;
function Invite(announcement) {
  let _alert;
  let channelId;
  let closure_5;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items2;
  let onDismiss;
  let open;
  let open2;
  let state;
  announcement = announcement.announcement;
  ({ onOpen: importDefault, onDismiss } = announcement);
  let closure_3;
  let ref;
  react = undefined;
  let tmp = announcement;
  let tmp2 = onDismiss;
  const onShow = announcement.onShow;
  obj = announcement(onDismiss[23]);
  const drawerWidth = obj.useDrawerWidth();
  const obj2 = announcement(onDismiss[24]);
  const youBarHorizontalMargin = obj2.useYouBarHorizontalMargin();
  const obj3 = announcement(onDismiss[25]);
  const tmp5 = closure_18(drawerWidth, youBarHorizontalMargin, obj3.useYouBarTotalHeight());
  const obj4 = announcement(onDismiss[16]);
  const currentNavigationRouteName = obj4.useCurrentNavigationRouteName();
  const obj5 = announcement(onDismiss[17]);
  const isChannelFocused = obj5.useIsChannelFocused();
  const isChatBesideChannelList = require("useChatLayout")().isChatBesideChannelList;
  const obj6 = announcement(onDismiss[19]);
  const isMobileQuestDockRendered = obj6.useIsMobileQuestDockRendered();
  const tmp10 = require("useKeyboardIsOpen")({ includeCustomKeyboard: true });
  const obj7 = announcement(onDismiss[21]);
  const connectionBannerHeight = obj7.useConnectionBannerHeight();
  const obj8 = announcement(onDismiss[16]);
  const isModalOpen = obj8.useIsModalOpen();
  const items = [ActionSheetStore, NativeMenuStore, AlertStore, RTCConnectionStore, AppStateStore];
  const obj9 = announcement(onDismiss[22]);
  let tmp13 = obj9.useStateFromStores(items, () => {
    let tmp2 = !open.isOpen();
    open.isOpen();
    if (tmp2) {
      tmp2 = !open2.isOpen();
    }
    if (tmp2) {
      tmp2 = null == _alert.getAlert();
    }
    if (tmp2) {
      tmp2 = null == channelId.getChannelId();
    }
    if (tmp2) {
      tmp2 = state.getState() === constants.ACTIVE;
    }
    return tmp2;
  }) && !isModalOpen && !isMobileQuestDockRendered;
  if (tmp13) {
    let tmp14 = !isChannelFocused;
    if (isChannelFocused) {
      tmp14 = isChatBesideChannelList;
    }
    tmp13 = tmp14;
  }
  if (tmp13) {
    tmp13 = !tmp10;
  }
  if (tmp13) {
    tmp13 = 0 === connectionBannerHeight;
  }
  if (tmp13) {
    const obj10 = { name: currentNavigationRouteName };
    const tmpResult = tmp(tmp2[16]);
    tmp13 = null != tmpResult.coerceGuildsRoute(obj10);
  }
  closure_3 = tmp13;
  ref = react.useRef(false);
  const tmp16 = require("useStableCallback")(onShow);
  react = tmp16;
  const items1 = [tmp13, announcement, tmp16];
  const effect = react.useEffect(() => {
    let tmp = closure_3;
    setSurveyInviteVisible(closure_3);
    if (closure_3) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(announcement, "polite");
      closure_5();
    }
  }, items1);
  const effect1 = react.useEffect(() => () => closure_1_14(false), []);
  let tmp19 = null;
  if (tmp13) {
    ({
      start: true,
      end: true,
      icon: null,
      label: intl.string(require("module_2200")["8I9sPr"]),
      subLabel: intl2.string(require("module_2200").MDdo61),
      trailing: null,
      onPress() {
          obj = NavigationRouteUtils;
          if (!obj.isModalOpen()) {
            importDefault();
          }
        },
      accessibilityActions: items2,
      onAccessibilityAction(nativeEvent) {
          if ("dismiss" === nativeEvent.nativeEvent.actionName) {
            onDismiss();
          }
        }
    });
    const TableRow = tmp(tmp2[28]).TableRow;
    ({ IconComponent: tmp(tmp2[29]).ClipboardCheckIcon });
    const Icon = tmp(tmp2[28]).TableRow.Icon;
    intl = tmp(tmp2[30]).intl;
    intl2 = tmp(tmp2[30]).intl;
    ({ icon: null, variant: "tertiary", size: "sm", accessibilityLabel: intl3.string(tmp(tmp2[30]).t.cpT0Cq), onPress: onDismiss });
    const IconButton = tmp(tmp2[32]).IconButton;
    intl3 = tmp(tmp2[30]).intl;
    const obj15 = { name: "dismiss", label: intl4.string(tmp(tmp2[30]).t.cpT0Cq) };
    intl4 = tmp(tmp2[30]).intl;
    items2 = [obj15];
    tmp19 = <View style={tmp5.invite}>{null}</View>;
  }
  return tmp19;
}
let obj = function _markSeen() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj3;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj6 = { value: obj3.surveySeen(closure_0), done: false };
            obj3 = SurveyActionCreators;
            return obj6;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
            closure_0 = closure_3;
            const obj2 = closure_130_1(closure_130_2[35]);
            obj2.captureException(closure_0);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp16) {
        closure_3 = tmp16;
        if (0 === c4) {
          c6 = 3;
          throw tmp16;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function NPSInvite(survey) {
  let closure_1;
  survey = survey.survey;
  importDefault = _slicedToArray(react.useState(() => {
    obj = survey(dependencyMap[36]);
    return obj.v4();
  }), 1)[0];
  const intl = survey(1114).intl;
  return <Invite announcement={intl.string(_modDef2200["8I9sPr"])} onShow={function onShow() {
    function markSeen() {
      return closure_1_20(...arguments);
    }
    obj = AnalyticsUtilsDefault;
    const obj2 = { survey_id: survey.id, response_id };
    obj.track(constants.SENTIMENT_SURVEY_SHOWN, obj2);
    markSeen(survey.key);
  }} onDismiss={function onDismiss() {
    obj = AnalyticsUtilsDefault;
    const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
    obj.track(constants.SENTIMENT_SURVEY_ACTIONED, obj2);
    const obj3 = SurveyActionCreators;
    obj3.surveyHide(survey.key, true);
  }} onOpen={function onOpen() {
    const pushLazy = ModalActionCreatorsDefault.pushLazy;
    ModalActionCreatorsDefault;
    obj = { surveyId: survey.id, surveyKey: survey.key, responseId };
    const tmp2 = asyncRequire(18896, dependencyMap.paths);
    const obj2 = { trigger: Types.ModalOpenTrigger.USER_INTERACTION };
    return pushLazy(tmp2, obj, responseId, obj2);
  }} />;
}
function CUJInvite(survey) {
  let close;
  let markSeen;
  let modalKey;
  survey = survey.survey;
  dependencyMap = undefined;
  let tmp2 = dependencyMap;
  const tmp = survey;
  obj = survey(18899);
  const cUJSurveyCardDelivery = obj.useCUJSurveyCardDelivery(survey);
  const template = cUJSurveyCardDelivery.template;
  ({ markSeen, close } = cUJSurveyCardDelivery);
  dependencyMap = _slicedToArray(react.useState(() => {
    obj = survey(modalKey[36]);
    return obj.v4();
  }), 1)[0];
  let tmp4 = null;
  if (null != template) {
    const intl = tmp(1114).intl;
    tmp4 = <Invite announcement={intl.string(template(2364).GidZkq)} onShow={markSeen} onDismiss={close} onOpen={function onOpen() {
      const pushLazy = ModalActionCreatorsDefault.pushLazy;
      ModalActionCreatorsDefault;
      obj = { surveyId: survey.id, surveyKey: survey.key, template, modalKey };
      const tmp2 = asyncRequire(18901, dependencyMap.paths);
      const obj2 = { trigger: Types.ModalOpenTrigger.USER_INTERACTION };
      return pushLazy(tmp2, obj, modalKey, obj2);
    }} />;
  }
  return tmp4;
}
function EmbeddedSurveyInvite(survey) {
  survey = survey.survey;
  let tmp = null;
  obj = CUJSurveyCardExperimentDefault;
  if (obj.useConfig({ location: "cuj_survey_presentation" }, { autoTrackExposure: false }).enabled) {
    tmp = <CUJInvite survey={survey} />;
  }
  return tmp;
}
let react = react_mod;
const View = react_native.View;
const setSurveyInviteVisible = SurveyInviteStore.setSurveyInviteVisible;
({ AnalyticEvents: closure_15, AppStates: closure_16 } = Constants);
const jsx = Fragment.jsx;
let closure_18 = createStyles.createStyles((arg0, marginHorizontal, arg2) => {
  let obj2;
  obj = { invite: obj2 };
  obj2 = { position: "absolute", width: arg0 - 2 * marginHorizontal, marginHorizontal, bottom: arg2 + nativeDefault.space.PX_8, borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  return obj;
});
const result = size.fileFinishedImporting("modules/qualtrics/native/SurveyInvite.tsx");

export default function SurveyInvite() {
  let currentSurvey;
  let id;
  let survey;
  let userId;
  obj = get_initialized;
  const items = [SurveyStore, AuthenticationStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    obj = { survey: currentSurvey.getCurrentSurvey(), userId: id.getId() };
    return obj;
  });
  ({ survey, userId } = stateFromStoresObject);
  if (null != survey) {
    if (null != userId) {
      let tmp4;
      const _HermesInternal = HermesInternal;
      const combined = "" + userId + ":" + survey.key;
      if (true === survey.nps) {
        tmp4 = <NPSInvite key={combined} survey={survey} />;
      } else {
        tmp4 = null;
        if (true === survey.embedded) {
          tmp4 = <EmbeddedSurveyInvite key={combined} survey={survey} />;
        }
      }
      return tmp4;
    }
  }
  return null;
};
