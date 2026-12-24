// Module ID: 8920
// Function ID: 8921
// Name: EditCollectiblesCTAButton
// Dependencies: [19, 17, 5399, 1073, 1633, 21, 5398, 575, 8921, 2183, 8536, 8922, 1114, 5836, 8923, 8924, 8523, 5834, 1637, 504, 1662, 5936, 5939, 2]

// Module 8920 (EditCollectiblesCTAButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import intl4 from "intl" /* 1114 */;
import MediaKeyboardConstants from "MediaKeyboardConstants" /* 1633 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2183 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8523 */;
import EditCollectiblesActionCreators from "EditCollectiblesActionCreators" /* 8923 */;
import openProductDetailsActionSheet from "openProductDetailsActionSheet" /* 8924 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function useEditCollectiblesCTA(user) {
  let isTryItOut;
  let onApply;
  let product;
  let purchase;
  user = user.user;
  const selectedSkuId = user.selectedSkuId;
  ({ isTryItOut, onApply } = user);
  const onClose = user.onClose;
  const analyticsLocations = user.analyticsLocations;
  const analyticsSource = user.analyticsSource;
  let constants;
  let c7;
  let isShopStandalonePdpMobileEnabled;
  let tmp = onApply;
  let tmp2 = selectedSkuId(onApply[8])(selectedSkuId);
  ({ purchase, product } = tmp2);
  let obj = selectedSkuId(onApply[9]);
  const canUseCollectiblesResult = obj.canUseCollectibles(user);
  const tmp4 = user;
  let obj2 = user(onApply[10]);
  let result = obj2.isPremiumCollectiblesProduct(product);
  if (!result) {
    const tmp4Result = tmp4(tmp[10]);
    result = tmp4Result.isPremiumCollectiblesPurchase(purchase);
  }
  let result1 = !canUseCollectiblesResult;
  if (result1) {
    const tmp4Result3 = tmp4(tmp[10]);
    result1 = tmp4Result3.isPremiumCollectiblesPurchase(purchase);
  }
  let tmp7 = null == selectedSkuId;
  if (!tmp7) {
    tmp7 = null != purchase && !result1;
    const tmp8 = null != purchase && !result1;
  }
  if (!tmp7) {
    tmp7 = result && isTryItOut;
    const tmp9 = result && isTryItOut;
  }
  constants = tmp7;
  if (result) {
    result = !canUseCollectiblesResult;
  }
  if (result) {
    result = !isTryItOut;
  }
  c7 = result;
  const tmp4Result4 = tmp4(tmp[11]);
  isShopStandalonePdpMobileEnabled = tmp4Result4.useIsShopStandalonePdpMobileEnabled("edit_collectibles_cta_button");
  const items = [tmp7, result, user];
  const items1 = [tmp7, onApply, onClose, result, isShopStandalonePdpMobileEnabled, analyticsLocations, analyticsSource, selectedSkuId];
  const memo = onClose.useMemo(() => {
    let stringResult;
    const tmp = constants;
    if (tmp) {
      const intl3 = intl4.intl;
      stringResult = intl3.string(intl4.t.Jh8fJz);
    } else {
      const tmp2 = c7;
      if (tmp2) {
        let stringResult1;
        const obj = PremiumUtilsDefault;
        const isPremiumResult = obj.isPremium(user);
        const intl2 = intl4.intl;
        const string = intl2.string;
        const t = intl4.t;
        if (isPremiumResult) {
          stringResult1 = string(t.KXLX7l);
        } else {
          stringResult1 = string(t.mr4K7D);
        }
        stringResult = stringResult1;
      } else {
        const intl = intl4.intl;
        stringResult = intl.string(intl4.t.fYfGgK);
      }
    }
    return stringResult;
  }, items);
  let obj3 = {
    buttonText: memo,
    needsNitro: result,
    handlePressCta: onClose.useCallback(() => {
      const tmp = constants;
      if (tmp) {
        const obj6 = HapticUtils;
        const result = obj6.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
        onApply();
      } else {
        const tmp2 = c7;
        if (tmp2) {
          if (onClose != null) {
            tmp21();
          }
          const obj5 = EditCollectiblesActionCreators;
          const result1 = obj5.navigateToNitroManagement();
        } else {
          const tmp3 = isShopStandalonePdpMobileEnabled;
          if (tmp3) {
            if (null != selectedSkuId) {
              const obj2 = { skuId: tmp4, analyticsLocations, stageCollectibleChangeForEditProfile: onApply };
              const obj3 = openProductDetailsActionSheet;
              const result2 = obj3.openProductDetailsActionSheetForSku(obj2, "stack");
            }
          }
          if (onClose != null) {
            tmp6();
          }
          const obj4 = { analyticsLocations, analyticsSource, initialProductSkuId: selectedSkuId, screen: constants.SHOP_ALL };
          const obj = CollectiblesActionCreators;
          const result3 = obj.openCollectiblesShopMobile(obj4);
        }
      }
      const obj7 = ActionSheetActionCreatorsDefault;
      obj7.hideActionSheet();
    }, items1)
  };
  return obj3;
}
let View = react_native.View;
let closure_6 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
let closure_7 = MediaKeyboardConstants.MEDIA_PICKER_SEND_BUTTON_SPRING;
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let closure_9 = createStyles.createStyles((arg0) => {
  let rect;
  let num = 12;
  if (arg0) {
    num = 0;
  }
  let num2 = 24;
  let num3 = 24;
  const obj = { buttonRowContainer: { flexGrow: 0, flexDirection: "row", justifyContent: "flex-end", paddingHorizontal: num, minHeight: 48 }, buttonContainer: rect };
  if (arg0) {
    num3 = nativeDefault.space.PX_16;
  }
  rect = { position: "absolute", bottom: 0, left: 0, right: 0, marginLeft: num3, marginRight: num2, flexDirection: "column", justifyContent: "flex-end" };
  if (arg0) {
    num2 = nativeDefault.space.PX_16;
  }
  return obj;
});
createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles((arg0) => {
  const obj = { footer: { borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, paddingBottom: Math.max(arg0, nativeDefault.space.PX_12) } };
  ({ borderTopWidth: 1, borderTopColor: nativeDefault.colors.BORDER_SUBTLE, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_12, paddingBottom: Math.max(arg0, nativeDefault.space.PX_12) });
  return obj;
});
let closure_12 = { code: "(function EditCollectiblesCTAButtonTsx1(){let[shouldShowButton,APPLY_BUTTON_BOUNCE_DISTANCE,APPLY_BUTTON_SCALE_TRANSITION,reducedMotion,withSpring,MEDIA_PICKER_SEND_BUTTON_SPRING]=this.__closure;const targetTranslateY=shouldShowButton.get()?0:APPLY_BUTTON_BOUNCE_DISTANCE;const targetScale=shouldShowButton.get()?1:APPLY_BUTTON_SCALE_TRANSITION;return{transform:[{translateY:reducedMotion?targetTranslateY:withSpring(targetTranslateY,MEDIA_PICKER_SEND_BUTTON_SPRING)},{scale:reducedMotion?targetScale:withSpring(targetScale,MEDIA_PICKER_SEND_BUTTON_SPRING)}]};})" };
let closure_13 = { code: "(function EditCollectiblesCTAButtonTsx2(){let[shouldShowButton]=this.__closure;return{pointerEvents:shouldShowButton.get()?'box-none':'none'};})" };
let closure_14 = { code: "(function EditCollectiblesCTAButtonTsx3(){let[shouldShowButton,reducedMotion,withSpring,MEDIA_PICKER_SEND_BUTTON_SPRING]=this.__closure;const targetOpacity=shouldShowButton.get()?1:0;return{opacity:reducedMotion?targetOpacity:withSpring(targetOpacity,{...MEDIA_PICKER_SEND_BUTTON_SPRING,overshootClamping:true})};})" };
const memoResult = react.memo(function EditCollectiblesCTAButton(onLayout) {
  let analyticsLocations;
  let analyticsSource;
  let buttonText;
  let closure_0;
  let currentSkuId;
  let handlePressCta;
  let isTryItOut;
  let isUserProfileEditingRefresh;
  let needsNitro;
  let onApply;
  let onClose;
  let selectedSkuId;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp19;
  let tmp20;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let useReducedMotion;
  let user;
  ({ selectedSkuId, isUserProfileEditingRefresh } = onLayout);
  ({ user, currentSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource } = onLayout);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  _require = undefined;
  let sharedValue;
  onLayout = onLayout.onLayout;
  const tmp = closure_9(isUserProfileEditingRefresh);
  let tmp2 = sharedValue;
  const bottom = sharedValue(1637)().bottom;
  let obj = require("get initialized");
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  _require = tmp6;
  const obj2 = require("module_1662");
  sharedValue = obj2.useSharedValue(false);
  const items1 = [tmp6, sharedValue];
  const effect = react.useEffect(() => {
    const result = sharedValue.set(closure_0);
  }, items1);
  const items2 = [closure_12, sharedValue, 60, 0.9, stateFromStores, , ];
  const useAnimatedStyle = require("module_1662").useAnimatedStyle;
  require("module_1662");
  items2[5] = require("spring/spring").withSpring;
  items2[6] = closure_7;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items2;
  class EditCollectiblesCTAButtonTsx1 {
    constructor() {
      let num = 0;
      const obj = _undefined;
      if (!_undefined.get()) {
        num = c1;
      }
      let num2 = 1;
      if (!obj.get()) {
        num2 = c2;
      }
      let tmp2 = num;
      if (!c3) {
        tmp2 = _undefined2(num, c5);
      }
      const transform = [{ translateY: tmp2 }, ];
      let tmp5 = num2;
      if (!c3) {
        tmp5 = _undefined2(num2, c5);
      }
      transform[1] = { scale: tmp5 };
      return { transform };
    }
  }
  const items3 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
  EditCollectiblesCTAButtonTsx1.__closure = items3;
  EditCollectiblesCTAButtonTsx1.__workletHash = 3346300187216;
  EditCollectiblesCTAButtonTsx1.__initData = tmp11;
  const animatedStyle = useAnimatedStyle(EditCollectiblesCTAButtonTsx1);
  const items4 = [closure_13, sharedValue];
  c0 = undefined;
  [tmp19, tmp20] = items4;
  const tmp10 = closure_7;
  const tmp4Result = require("module_1662");
  class EditCollectiblesCTAButtonTsx2 {
    constructor() {
      let pointerEvents = "none";
      if (_undefined.get()) {
        pointerEvents = "box-none";
      }
      return { pointerEvents };
    }
  }
  const items5 = [tmp20];
  EditCollectiblesCTAButtonTsx2.__closure = items5;
  EditCollectiblesCTAButtonTsx2.__workletHash = 2472922412820;
  EditCollectiblesCTAButtonTsx2.__initData = tmp19;
  const animatedProps = tmp4Result.useAnimatedProps(EditCollectiblesCTAButtonTsx2);
  const items6 = [closure_14, sharedValue, stateFromStores, , ];
  const useAnimatedStyle2 = tmp4(1662).useAnimatedStyle;
  require("module_1662");
  items6[3] = require("spring/spring").withSpring;
  items6[4] = tmp10;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp23, tmp24, tmp25, tmp26, tmp27] = items6;
  class EditCollectiblesCTAButtonTsx3 {
    constructor() {
      let num = 0;
      if (_undefined.get()) {
        num = 1;
      }
      let opacity = num;
      if (!c1) {
        const obj = { overshootClamping: true };
        const merged = Object.assign(c3);
        opacity = _undefined2(num, obj);
      }
      return { opacity };
    }
  }
  const items7 = [tmp24, tmp25, tmp26, tmp27];
  EditCollectiblesCTAButtonTsx3.__closure = items7;
  EditCollectiblesCTAButtonTsx3.__workletHash = 13264991240196;
  EditCollectiblesCTAButtonTsx3.__initData = tmp23;
  const animatedStyle2 = useAnimatedStyle2(EditCollectiblesCTAButtonTsx3);
  ({ buttonText, needsNitro, handlePressCta } = useEditCollectiblesCTA({ user, selectedSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource }));
  const items8 = [tmp.buttonContainer, animatedStyle2];
  let str = "no-hide-descendants";
  useEditCollectiblesCTA({ user, selectedSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource });
  View = tmp2(1662).View;
  if (selectedSkuId !== currentSkuId) {
    str = "auto";
  }
  const items9 = [tmp.buttonRowContainer, animatedStyle, { marginBottom: bottom }];
  const View2 = tmp2(1662).View;
  let str2 = "primary";
  const Button = tmp4(5939).Button;
  if (needsNitro) {
    str2 = "active";
  }
  let str3 = "md";
  if (isUserProfileEditingRefresh) {
    str3 = "lg";
  }
  return <View style={items8} animatedProps={animatedProps} accessibilityElementsHidden={selectedSkuId === currentSkuId} importantForAccessibility={str} onLayout={onLayout}>{null}</View>;
});
const memoResult1 = react.memo(function EditCollectiblesAccessibleFooterButton(selectedSkuId) {
  let analyticsLocations;
  let analyticsSource;
  let currentSkuId;
  let handlePressCta;
  let isTryItOut;
  let needsNitro;
  let onApply;
  let onClose;
  let user;
  selectedSkuId = selectedSkuId.selectedSkuId;
  ({ user, currentSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource } = selectedSkuId);
  const tmp2 = closure_10(useSafeAreaInsetsDefault().bottom);
  const tmp3 = useEditCollectiblesCTA({ user, selectedSkuId, isTryItOut, onApply, onClose, analyticsLocations, analyticsSource });
  let buttonText = tmp3.buttonText;
  ({ needsNitro, handlePressCta } = tmp3);
  let str = "primary";
  const Button = components_Button_Button.Button;
  if (needsNitro) {
    str = "primary";
    if (selectedSkuId !== currentSkuId) {
      str = "active";
    }
  }
  if (selectedSkuId === currentSkuId) {
    const intl = tmp7(1114).intl;
    buttonText = intl.string(tmp7(1114).t.Jh8fJz);
  }
  return <tmp6 style={tmp2.footer}>{null}</tmp6>;
});
let result = size.fileFinishedImporting("modules/user_profile/native/EditCollectiblesCTAButton.tsx");

export default memoResult;
export const EditCollectiblesAccessibleFooterButton = memoResult1;
