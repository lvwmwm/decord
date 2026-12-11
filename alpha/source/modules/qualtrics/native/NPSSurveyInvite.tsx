// Module ID: 18742
// Function ID: 18743
// Name: NPSSurveyInvite
// Dependencies: [5, 32, 19, 17, 5672, 10938, 502, 5451, 8021, 11929, 2124, 18699, 1071, 21, 5242, 575, 5417, 10913, 5420, 17198, 6993, 17211, 504, 11898, 17206, 17210, 1271, 1258, 5251, 1113, 2199, 17883, 1244, 6856, 17817, 8100, 6940, 5809, 18743, 2125, 5811, 2]
// Exports: default

// Module 18742 (NPSSurveyInvite)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import Types from "Types" /* 5811 */;
import SurveyActionCreators from "SurveyActionCreators" /* 17883 */;
import NPSSurveyInviteStore from "NPSSurveyInviteStore" /* 18699 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5672 */;
import NativeMenuStore from "NativeMenuStore" /* 10938 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import SurveyStore from "SurveyStore" /* 8021 */;
import AlertStore from "AlertStore" /* 11929 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c4, c5, closure_1, closure_2, importDefault;

let closure_15;
let closure_16;
function NPSInvite(survey) {
  let _alert;
  let channelId;
  let constants2;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items2;
  let open;
  let open2;
  let state;
  survey = survey.survey;
  importDefault = undefined;
  let first;
  let ref;
  let tmp = survey;
  let tmp2 = first;
  let obj = survey(first[23]);
  const drawerWidth = obj.useDrawerWidth();
  let obj2 = survey(first[24]);
  const youBarHorizontalMargin = obj2.useYouBarHorizontalMargin();
  let obj3 = survey(first[25]);
  let tmp5 = closure_18(drawerWidth, youBarHorizontalMargin, obj3.useYouBarTotalHeight());
  let obj4 = survey(first[16]);
  const currentNavigationRouteName = obj4.useCurrentNavigationRouteName();
  let obj5 = survey(first[17]);
  const isChannelFocused = obj5.useIsChannelFocused();
  const tmp8 = importDefault;
  const isChatBesideChannelList = require("useChatLayout")().isChatBesideChannelList;
  let obj6 = survey(first[19]);
  const isMobileQuestDockRendered = obj6.useIsMobileQuestDockRendered();
  const tmp10 = require("useKeyboardIsOpen")({ includeCustomKeyboard: true });
  const obj7 = survey(first[21]);
  const connectionBannerHeight = obj7.useConnectionBannerHeight();
  const obj8 = survey(first[16]);
  const isModalOpen = obj8.useIsModalOpen();
  const items = [ActionSheetStore, NativeMenuStore, AlertStore, RTCConnectionStore, AppStateStore];
  const obj9 = survey(first[22]);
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
      tmp2 = state.getState() === constants2.ACTIVE;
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
  importDefault = tmp13;
  first = _slicedToArray(react.useState(() => {
    const obj = survey(first[26]);
    return obj.v4();
  }), 1)[0];
  ref = react.useRef(false);
  const items1 = [tmp13, first, , ];
  ({ id: arr2[2], key: arr2[3] } = survey);
  const effect = react.useEffect(() => {
    function markSeen() {
      return obj(...arguments);
    }
    let obj = function _markSeen() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj3;
        if (c5 === 2) {
          c5 = 3;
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
          let c3;
          try {
            let key;
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                closure_1 = tmp;
                key = tmp4;
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj6 = { value: obj3.surveySeen(key.key), done: false };
                obj3 = closure_2_0(first[31]);
                return obj6;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                key = closure_2;
                const obj2 = closure_2_1(first[32]);
                obj2.captureException(key);
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp16) {
            closure_2 = tmp16;
            if (0 === c3) {
              c5 = 3;
              throw tmp16;
            } else {
              c4 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    let tmp = closure_1;
    setNPSSurveyInviteVisible(closure_1);
    if (closure_1) {
      const tmp3 = ref;
      tmp = !ref.current;
    }
    if (tmp) {
      const tmp4 = ref;
      ref.current = true;
      obj = closure_1(response_id[27]);
      let obj2 = { survey_id: obj.id, response_id };
      obj.track(constants.SENTIMENT_SURVEY_SHOWN, obj2);
      const AccessibilityAnnouncer = survey(response_id[28]).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = survey(response_id[29]).intl;
      announce(intl.string(closure_1(response_id[30])["8I9sPr"]), "polite");
      markSeen();
    }
  }, items1);
  const effect1 = react.useEffect(() => () => closure_1_14(false), []);
  let tmp19 = null;
  if (tmp13) {
    function dismissInvite() {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
      obj.track(constants.SENTIMENT_SURVEY_ACTIONED, obj2);
      const obj3 = SurveyActionCreators;
      obj3.surveyHide(survey.key, true);
    }
    ({
      start: true,
      end: true,
      icon: null,
      label: intl.string(tmp8(tmp2[30])["8I9sPr"]),
      subLabel: intl2.string(tmp8(tmp2[30]).MDdo61),
      trailing: null,
      onPress: function openSurvey() {
          const obj = NavigationRouteUtils;
          const tmp2 = dependencyMap;
          if (!obj.isModalOpen()) {
            const pushLazy = ModalActionCreatorsDefault.pushLazy;
            const obj3 = { surveyId: null, surveyKey: null, responseId };
            ({ id: obj2.surveyId, key: obj2.surveyKey } = survey);
            const tmp5 = asyncRequire(18743, tmp2.paths);
            const obj5 = { trigger: Types.ModalOpenTrigger.USER_INTERACTION };
            pushLazy(tmp5, obj3, responseId, obj5);
          }
        },
      accessibilityActions: items2,
      onAccessibilityAction(nativeEvent) {
          if ("dismiss" === nativeEvent.nativeEvent.actionName) {
            const obj2 = { survey_id: survey.id, response_id, action_type: "dismissed", has_text: false };
            const obj = AnalyticsUtilsDefault;
            obj.track(constants.SENTIMENT_SURVEY_ACTIONED, obj2);
            const obj3 = SurveyActionCreators;
            obj3.surveyHide(survey.key, true);
          }
        }
    });
    const TableRow = tmp(tmp2[33]).TableRow;
    ({ IconComponent: tmp(tmp2[34]).ClipboardCheckIcon });
    const Icon = tmp(tmp2[33]).TableRow.Icon;
    intl = tmp(tmp2[29]).intl;
    intl2 = tmp(tmp2[29]).intl;
    ({ icon: null, variant: "tertiary", size: "sm", accessibilityLabel: intl3.string(tmp(tmp2[29]).t.cpT0Cq), onPress: dismissInvite });
    const IconButton = tmp(tmp2[35]).IconButton;
    intl3 = tmp(tmp2[29]).intl;
    const obj15 = { name: "dismiss", label: intl4.string(tmp(tmp2[29]).t.cpT0Cq) };
    intl4 = tmp(tmp2[29]).intl;
    items2 = [obj15];
    tmp19 = <View style={tmp5.invite}>{null}</View>;
  }
  return tmp19;
}
const View = react_native.View;
const setNPSSurveyInviteVisible = NPSSurveyInviteStore.setNPSSurveyInviteVisible;
({ AnalyticEvents: closure_15, AppStates: closure_16 } = Constants);
const jsx = Fragment.jsx;
let closure_18 = createStyles.createStyles((arg0, marginHorizontal, arg2) => {
  let obj2;
  const obj = { invite: obj2 };
  obj2 = { position: "absolute", width: arg0 - 2 * marginHorizontal, marginHorizontal, bottom: arg2 + nativeDefault.space.PX_8, borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
  return obj;
});
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSSurveyInvite.tsx");

export default function NPSSurveyInvite() {
  let currentSurvey;
  let id;
  let survey;
  let userId;
  let obj = get_initialized;
  const items = [SurveyStore, AuthenticationStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { survey: currentSurvey.getCurrentSurvey(), userId: id.getId() };
    return obj;
  });
  ({ survey, userId } = stateFromStoresObject);
  let nps;
  if (survey != null) {
    nps = survey.nps;
  }
  let tmp3 = null;
  if (true === nps) {
    tmp3 = null;
    if (null != userId) {
      const _HermesInternal = HermesInternal;
      tmp3 = <NPSInvite key={"" + userId + ":" + survey.key} survey={survey} />;
    }
  }
  return tmp3;
};
