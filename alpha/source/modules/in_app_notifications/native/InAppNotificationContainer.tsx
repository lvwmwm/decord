// Module ID: 11620
// Function ID: 11621
// Name: InAppNotificationContainer
// Dependencies: [32, 19, 17, 11621, 11606, 1071, 21, 1662, 5398, 11622, 11666, 11669, 11670, 11688, 11689, 12179, 12214, 12217, 12218, 12225, 1363, 12226, 11605, 504, 5935, 5952, 1715, 1259, 7190, 5937, 1189, 7791, 11649, 2]
// Exports: default

// Module 11620 (InAppNotificationContainer)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import timing_timing from "timing/timing" /* 5952 */;
import InAppNotificationUtils from "InAppNotificationUtils" /* 11605 */;
import MessageNotificationDefault from "MessageNotification" /* 11622 */;
import MessageFailedToSendNotificationDefault from "MessageFailedToSendNotification" /* 11666 */;
import ForumThreadCreatedNotificationDefault from "ForumThreadCreatedNotification" /* 11669 */;
import BugReporterNotification from "BugReporterNotification" /* 11670 */;
import AlertNotificationDefault from "AlertNotification" /* 11688 */;
import ReactionNotificationDefault from "ReactionNotification" /* 11689 */;
import ReminderNotificationDefault from "ReminderNotification" /* 12179 */;
import RestrictedHoursWarningNotificationDefault from "RestrictedHoursWarningNotification" /* 12214 */;
import MessageRequestNotificationDefault from "MessageRequestNotification" /* 12217 */;
import StageSpeakInviteNotificationDefault from "StageSpeakInviteNotification" /* 12218 */;
import ConjureTurnNotificationDefault from "ConjureTurnNotification" /* 12225 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import NativeMenuStore from "NativeMenuStore" /* 11621 */;
import InAppNotificationConstants from "InAppNotificationConstants" /* 11606 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set;

let Easing;
let NOTIFICATION_CONTAINER_MARGIN;
let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
let metroImportDefault;
let unpackModuleId;
function NotificationWrapper(notification) {
  notification = notification.notification;
  const type = notification.type;
  if (authStore2.MESSAGE === type) {
    return jsx(MessageNotificationDefault, { notification });
  } else if (authStore2.MESSAGE_FAILED_TO_SEND === type) {
    return jsx(MessageFailedToSendNotificationDefault, { notification });
  } else if (authStore2.FORUM_THREAD_CREATED === type) {
    return jsx(ForumThreadCreatedNotificationDefault, { notification });
  } else if (authStore2.BUG_REPORTER === type) {
    return jsx(BugReporterNotification.BugReporterNotification, { notification });
  } else if (authStore2.ALERT === type) {
    return jsx(AlertNotificationDefault, { notification });
  } else if (authStore2.REACTION === type) {
    return jsx(ReactionNotificationDefault, { notification });
  } else if (authStore2.MESSAGE_REMINDER === type) {
    return jsx(ReminderNotificationDefault, { notification });
  } else {
    if (authStore2.RESTRICTED_HOURS_WARNING !== type) {
      if (authStore2.RESTRICTED_SCHEDULE_UPDATED !== type) {
        if (authStore2.MESSAGE_REQUEST === type) {
          return jsx(MessageRequestNotificationDefault, { notification });
        } else if (authStore2.STAGE_SPEAK_INVITE === type) {
          return jsx(StageSpeakInviteNotificationDefault, { notification });
        } else if (authStore2.CONJURE_TURN === type) {
          return jsx(ConjureTurnNotificationDefault, { notification });
        } else {
          return null;
        }
      }
    }
    return jsx(RestrictedHoursWarningNotificationDefault, { notification });
  }
}
const StyleSheet = react_native.StyleSheet;
({ DEFAULT_ANIMATION_TIMING: metroImportDefault, extrapolateConfig: metroImportAll, MIN_SWIPE_DISTANCE: c9, MIN_SWIPE_VELOCITY: c10, PAN_INPUT_RANGE: unpackModuleId, NOTIFICATION_CONTAINER_MARGIN } = InAppNotificationConstants);
({ InAppNotificationTypes: closure_12, AnalyticEvents: map1 } = Constants);
const jsx = Fragment.jsx;
let obj = { duration: 200, easing: Easing.in(_mod1662.Easing.ease) };
Easing = _mod1662.Easing;
let obj2 = { safeAreaContainer: { position: "absolute", left: 0, right: 0, backgroundColor: "transparent", marginTop: 8, top: 0, bottom: 0 }, animatedContainer: { marginLeft: NOTIFICATION_CONTAINER_MARGIN, marginRight: NOTIFICATION_CONTAINER_MARGIN } };
let closure_16 = createStyles.createStyles(obj2);
let closure_18 = { code: "(function InAppNotificationContainerTsx1(){let[scheduleOnRN,setInitialized]=this.__closure;return scheduleOnRN(setInitialized,true);})" };
let closure_19 = { code: "(function InAppNotificationContainerTsx2(){let[startY,notificationGestureY,velocityY,scheduleOnRN,setPanning]=this.__closure;startY.set(notificationGestureY.get());velocityY.set(0);scheduleOnRN(setPanning,true);})" };
let closure_20 = { code: "(function InAppNotificationContainerTsx3(event){let[startY,notificationGestureY,velocityY]=this.__closure;const rawY=startY.get()+event.translationY;const newY=Math.min(rawY,startY.get());notificationGestureY.set(newY);velocityY.set(event.velocityY);})" };
let closure_21 = { code: "(function InAppNotificationContainerTsx4(finished){let[scheduleOnRN,handleDismissNotification]=this.__closure;if(finished){scheduleOnRN(handleDismissNotification,'swipe');}})" };
let closure_22 = { code: "(function InAppNotificationContainerTsx5(event){let[velocityY,MIN_SWIPE_VELOCITY,MIN_SWIPE_DISTANCE,notificationGestureY,withTiming,workletPanInputRangeIndex2,workletPanInputRangeIndex0,DEFAULT_ANIMATION_TIMING,_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification,setPanning,withSpring]=this.__closure;const shouldDismiss=Math.abs(velocityY.get())>=MIN_SWIPE_VELOCITY||Math.abs(event.translationY)>=MIN_SWIPE_DISTANCE;if(shouldDismiss&&event.translationY<=0){notificationGestureY.set(withTiming(event.translationY>0?workletPanInputRangeIndex2:workletPanInputRangeIndex0,DEFAULT_ANIMATION_TIMING,'animate-always',function InAppNotificationContainerTsx4Factory([_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification]){const InAppNotificationContainerTsx4=function(finished){if(finished){scheduleOnRN(handleDismissNotification,'swipe');}};InAppNotificationContainerTsx4.__closure=[scheduleOnRN,handleDismissNotification];InAppNotificationContainerTsx4.__workletHash=14549346579562;InAppNotificationContainerTsx4.__initData=_worklet_14549346579562_init_data;return InAppNotificationContainerTsx4;}([_worklet_14549346579562_init_data,scheduleOnRN,handleDismissNotification])));}else{scheduleOnRN(setPanning,false);notificationGestureY.set(withSpring(0,{damping:10,mass:1,stiffness:100,velocity:velocityY.get()},'animate-always'));}})" };
let closure_23 = { code: "(function InAppNotificationContainerTsx6(){let[scheduleOnRN,setPanning]=this.__closure;scheduleOnRN(setPanning,false);})" };
let closure_24 = { code: "(function InAppNotificationContainerTsx7(){let[notificationGestureY,scale,initialized,interpolate,PAN_INPUT_RANGE,extrapolateConfig,usesFullScaleEntrance]=this.__closure;const gestureY=notificationGestureY.get();const scaleValue=scale.get();const scaleTransform=initialized?interpolate(gestureY,PAN_INPUT_RANGE,[0.3,1,0.3],extrapolateConfig):usesFullScaleEntrance?1:scaleValue;const opacityTransform=initialized?interpolate(gestureY,PAN_INPUT_RANGE,[0,1,0],extrapolateConfig):scaleValue;return{transform:[{translateY:gestureY},{scale:scaleTransform}],opacity:opacityTransform};})" };
let result = size.fileFinishedImporting("modules/in_app_notifications/native/InAppNotificationContainer.tsx");

export default function InAppNotificationContainer(notification) {
  let str;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  notification = notification.notification;
  let guildId;
  let channelId;
  let messageId;
  let channelType;
  let sharedValue;
  let sharedValue1;
  let sharedValue3;
  let initialized;
  let closure_9;
  let first1;
  let handleDismissNotification;
  let tmp = closure_16();
  const tmp2 = notification;
  let tmp3 = channelId;
  obj = notification(channelId[20]);
  let isIOSResult = obj.isIOS();
  if (isIOSResult) {
    const tmp2Result = tmp2(tmp3[21]);
    isIOSResult = tmp2Result.shouldEnableYYTextReplacement({ location: "InAppNotificationContainer" });
  }
  let items = [notification];
  const memo = channelType.useMemo(() => {
    obj = InAppNotificationUtils;
    return obj.extractMetadataFromNotification(notification);
  }, items);
  guildId = memo.guildId;
  channelId = memo.channelId;
  messageId = memo.messageId;
  const obj3 = channelType;
  channelType = memo.channelType;
  const tmp2Result7 = tmp2(tmp3[7]);
  sharedValue = tmp2Result7.useSharedValue(0);
  const tmp2Result8 = tmp2(tmp3[7]);
  sharedValue1 = tmp2Result8.useSharedValue(0);
  const tmp2Result9 = tmp2(tmp3[7]);
  const sharedValue2 = tmp2Result9.useSharedValue(0);
  const tmp2Result10 = tmp2(tmp3[7]);
  sharedValue3 = tmp2Result10.useSharedValue(0);
  const tmp10 = messageId(channelType.useState(false), 2);
  initialized = tmp10[0];
  closure_9 = tmp10[1];
  const tmp12 = messageId(channelType.useState(false), 2);
  first1 = tmp12[0];
  let items1 = [sharedValue1];
  const items2 = [notification, guildId, channelId, messageId];
  const tmp2Result11 = tmp2(tmp3[23]);
  const stateFromStores = tmp2Result11.useStateFromStores(items1, () => sharedValue1.isOpen());
  handleDismissNotification = channelType.useCallback((dismissReason) => {
    if (null != dismissReason) {
      const obj2 = { type: notification.type, guildId, channelId, dismissReason, inAppNotificationId: notification.inAppNotificationId, messageId };
      obj = InAppNotificationUtils;
      obj.trackDismissed(obj2);
    }
    const onDismiss = notification.onDismiss;
    if (onDismiss != null) {
      onDismiss();
    }
  }, items2);
  guildId(tmp3[24])(() => {
    let tmp4;
    let tmp5;
    let tmp6;
    const items = [closure_18, , ];
    set = sharedValue3.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    items[1] = _mod1715.scheduleOnRN;
    items[2] = closure_9;
    let c0;
    let c1;
    [tmp4, tmp5, tmp6] = items;
    const tmp3 = obj;
    class InAppNotificationContainerTsx1 {
      constructor() {
        return _undefined(c1, true);
      }
    }
    const items1 = [tmp5, tmp6];
    InAppNotificationContainerTsx1.__closure = items1;
    InAppNotificationContainerTsx1.__workletHash = 4111779721667;
    InAppNotificationContainerTsx1.__initData = tmp4;
    const result = set(withTiming(1, tmp3, "respect-motion-settings", InAppNotificationContainerTsx1));
    return () => {
      obj = notification(channelId[7]);
      return obj.cancelAnimation(sharedValue3);
    };
  });
  const items3 = [initialized, notification.type, guildId, channelId, notification.inAppNotificationId, messageId, channelType];
  const effect = channelType.useEffect(() => {
    const tmp = first;
    if (tmp) {
      const obj2 = { type: notification.type, guild_id: guildId, channel_id: channelId, in_app_notification_id: notification.inAppNotificationId, message_id: messageId, channel_type: channelType };
      obj = AnalyticsUtilsDefault;
      obj.track(map1.IN_APP_NOTIFICATION_SHOWN, obj2);
    }
  }, items3);
  const first2 = handleDismissNotification[0];
  const tmp22 = handleDismissNotification[2];
  const Gesture = tmp2(tmp3[28]).Gesture;
  const items4 = [closure_19, sharedValue2, sharedValue, sharedValue1, , ];
  const onBegin = Gesture.Pan().onBegin;
  Gesture.Pan();
  items4[4] = tmp2(tmp3[26]).scheduleOnRN;
  items4[5] = tmp12[1];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items4;
  const tmp17 = guildId;
  const tmp20 = handleDismissNotification;
  class InAppNotificationContainerTsx2 {
    constructor() {
      const result = _undefined.set(_undefined2.get());
      const result1 = _undefined3.set(0);
      _undefined4(c4, true);
    }
  }
  const items5 = [tmp25, tmp26, tmp27, tmp28, tmp29];
  InAppNotificationContainerTsx2.__closure = items5;
  InAppNotificationContainerTsx2.__workletHash = 9958676486255;
  InAppNotificationContainerTsx2.__initData = tmp24;
  const items6 = [closure_20, sharedValue2, sharedValue, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp30, tmp31, tmp32, tmp33] = items6;
  const onBeginResult = onBegin(InAppNotificationContainerTsx2);
  class InAppNotificationContainerTsx3 {
    constructor(translationY) {
      const sum = _undefined.get() + translationY.translationY;
      const result = _undefined2.set(Math.min(sum, _undefined.get()));
      const result1 = _undefined3.set(translationY.velocityY);
    }
  }
  const items7 = [tmp31, tmp32, tmp33];
  InAppNotificationContainerTsx3.__closure = items7;
  InAppNotificationContainerTsx3.__workletHash = 8301292753596;
  InAppNotificationContainerTsx3.__initData = tmp30;
  const items8 = [closure_22, sharedValue1, first1, closure_9, sharedValue, , , , , , , , , ];
  const onEnd = onBeginResult.onUpdate(InAppNotificationContainerTsx3).onEnd;
  onBeginResult.onUpdate(InAppNotificationContainerTsx3);
  items8[5] = tmp2(tmp3[25]).withTiming;
  items8[6] = tmp22;
  items8[7] = first2;
  items8[8] = sharedValue3;
  items8[9] = closure_21;
  items8[10] = tmp2(tmp3[26]).scheduleOnRN;
  items8[11] = handleDismissNotification;
  items8[12] = tmp12[1];
  items8[13] = tmp2(tmp3[29]).withSpring;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  [tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items8;
  class InAppNotificationContainerTsx5 {
    constructor(translationY) {
      let tmp10;
      let tmp11;
      let tmp12;
      obj = _undefined;
      if (Math.abs(_undefined.get()) >= c1) {
        if (translationY.translationY <= 0) {
          const items = [c8, c9, c10];
          const tmp4 = translationY.translationY > 0 ? c5 : c6;
          [tmp10, tmp11, tmp12] = items;
          class InAppNotificationContainerTsx4 {
            constructor(arg0) {
              tmp = translationY;
              if (tmp) {
                tmp2 = closure_0;
                tmp3 = closure_1;
                str = "swipe";
                tmp4 = closure_0(closure_1, "swipe");
              }
              return;
            }
          }
          const items1 = [tmp11, tmp12];
          InAppNotificationContainerTsx4.__closure = items1;
          InAppNotificationContainerTsx4.__workletHash = 14549346579562;
          InAppNotificationContainerTsx4.__initData = tmp10;
          const result = _undefined2.set(_undefined3(tmp4, tmp5, "animate-always", InAppNotificationContainerTsx4));
        }
      } else {
        const _Math = Math;
        let tmp = c2;
      }
      const obj2 = { damping: 10, mass: 1, stiffness: 100, velocity: obj.get() };
      const result1 = _undefined2.set(_undefined4(0, obj2, "animate-always"));
    }
  }
  const items9 = [tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48];
  InAppNotificationContainerTsx5.__closure = items9;
  InAppNotificationContainerTsx5.__workletHash = 2367609266943;
  InAppNotificationContainerTsx5.__initData = tmp35;
  const items10 = [closure_23, , ];
  const onFinalize = onEnd(InAppNotificationContainerTsx5).onFinalize;
  onEnd(InAppNotificationContainerTsx5);
  items10[1] = tmp2(tmp3[26]).scheduleOnRN;
  items10[2] = tmp12[1];
  c0 = undefined;
  c1 = undefined;
  [tmp50, tmp51, tmp52] = items10;
  class InAppNotificationContainerTsx6 {
    constructor() {
      _undefined(c1, false);
    }
  }
  const items11 = [tmp51, tmp52];
  InAppNotificationContainerTsx6.__closure = items11;
  InAppNotificationContainerTsx6.__workletHash = 1825489770853;
  InAppNotificationContainerTsx6.__initData = tmp50;
  const items12 = [closure_24, sharedValue, sharedValue3, initialized, , , , ];
  const onFinalizeResult = onFinalize(InAppNotificationContainerTsx6);
  const useAnimatedStyle = tmp2(tmp3[7]).useAnimatedStyle;
  tmp2(tmp3[7]);
  items12[4] = tmp2(tmp3[7]).interpolate;
  items12[5] = tmp20;
  items12[6] = initialized;
  items12[7] = isIOSResult;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62] = items12;
  class InAppNotificationContainerTsx7 {
    constructor() {
      let num;
      const value = _undefined.get();
      let value2 = _undefined2.get();
      const items = [{ translateY: value }, ];
      if (c2) {
        num = _undefined3(value, c4, [0.3, 1, 0.3], c5);
      } else {
        num = 1;
        if (!c6) {
          num = value2;
        }
      }
      obj = { transform: items, opacity: value2 };
      items[1] = { scale: num };
      if (c2) {
        value2 = _undefined3(value, c4, [0, 1, 0], c5);
      }
      return obj;
    }
  }
  const items13 = [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62];
  InAppNotificationContainerTsx7.__closure = items13;
  InAppNotificationContainerTsx7.__workletHash = 9732012167849;
  InAppNotificationContainerTsx7.__initData = tmp55;
  const items14 = [handleDismissNotification, initialized, sharedValue, sharedValue1, first1];
  const animatedStyle = useAnimatedStyle(InAppNotificationContainerTsx7);
  const memo1 = obj3.useMemo(() => ({ notificationGestureY: sharedValue, velocityY: sharedValue1, initialized, handleDismissNotification, panning: first1 }), items14);
  const OverlayView = tmp2(tmp3[30]).OverlayView;
  const rect = { top: true, bottom: true, left: true, right: true, style: tmp.safeAreaContainer, pointerEvents: "box-none", importantForAccessibility: str, children: null };
  str = undefined;
  const SafeAreaPaddingView = tmp2(tmp3[31]).SafeAreaPaddingView;
  if (stateFromStores) {
    str = "no-hide-descendants";
  }
  const Provider = tmp2(tmp3[32]).InAppNotificationContext.Provider;
  const GestureDetector = tmp2(tmp3[28]).GestureDetector;
  const items15 = [tmp.animatedContainer, animatedStyle];
  const View = tmp17(tmp3[7]).View;
  return <OverlayView style={sharedValue.absoluteFill} pointerEvents="box-none">{null}</OverlayView>;
};
