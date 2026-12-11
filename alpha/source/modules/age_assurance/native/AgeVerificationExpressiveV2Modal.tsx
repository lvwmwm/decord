// Module ID: 8076
// Function ID: 8077
// Name: AgeVerificationExpressiveV2Modal
// Dependencies: [5, 32, 19, 17, 5897, 1071, 21, 1402, 8077, 8079, 8081, 1381, 8083, 8085, 7338, 5242, 575, 8087, 8088, 8072, 8089, 5898, 8059, 8060, 5888, 8092, 8042, 8044, 5761, 8093, 5762, 8034, 2195, 8097, 8101, 1113, 3603, 6947, 6856, 8102, 8217, 7719, 5809, 6884, 8219, 8220, 1271, 7368, 2]
// Exports: default

// Module 8076 (AgeVerificationExpressiveV2Modal)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import user from "user" /* 1402 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2195 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5888 */;
import AgeVerificationConstants from "AgeVerificationConstants" /* 5897 */;
import AgeVerificationAnalyticsUtils from "AgeVerificationAnalyticsUtils" /* 5898 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8034 */;
import AgeVerificationCustomTab from "AgeVerificationCustomTab" /* 8059 */;
import AgeVerificationAuthSession from "AgeVerificationAuthSession" /* 8060 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c3, closure_4;

let c10;
let c9;
let obj2;
let obj3;
let obj4;
function startsVerificationRequest(method) {
  let tmp3 = method.method !== user.AgeAssuranceMethod.GOOGLE_WALLET;
  if (tmp3) {
    tmp3 = method.method !== user.AgeAssuranceMethod.OS_SIGNAL;
  }
  return tmp3;
}
function MethodsScreen(onClose) {
  let InlineNotice;
  let _undefined;
  let c10;
  let c6;
  let c9;
  let entryPoint;
  let error;
  let fn;
  let footerMessage;
  let getAgeVerificationGetStartedSubtitle;
  let initiateAgeVerificationV2;
  let intl2;
  let items9;
  let loading;
  let methods;
  let obj18;
  let obj19;
  let obj24;
  let outageBannerMessage;
  let refetch;
  let tmp20Result;
  let tmp2Result;
  ({ entryPoint, navigation } = onClose);
  onClose = onClose.onClose;
  const modalSessionId = onClose.modalSessionId;
  methods = undefined;
  let onComplete;
  c6 = undefined;
  initiateAgeVerificationV2 = undefined;
  c9 = undefined;
  c10 = undefined;
  closure_11 = undefined;
  let tmp = closure_11();
  const tmp2 = navigation;
  const tmp3 = onComplete;
  let obj = navigation(onComplete[17]);
  const shouldShowExpressiveModalSubtitleAlt = obj.useShouldShowExpressiveModalSubtitleAlt("age_verification_expressive_v2_modal");
  let obj2 = navigation(onComplete[18]);
  const ageVerificationMethodsV2 = obj2.useAgeVerificationMethodsV2();
  ({ loading, methods } = ageVerificationMethodsV2);
  ({ footerMessage, outageBannerMessage, refetch, error } = ageVerificationMethodsV2);
  let obj3 = navigation(onComplete[19]);
  const availableMethodsV2 = obj3.useAvailableMethodsV2(methods);
  let items = [onComplete, onClose];
  onComplete = onComplete.useCallback(() => {
    if (onComplete != null) {
      tmp();
    }
    onClose();
  }, items);
  let obj4 = navigation(onComplete[20]);
  const initiateAgeVerificationV21 = obj4.useInitiateAgeVerificationV2({ onComplete, entryPoint, onMethodUnavailable: refetch });
  ({ rateLimited: c6, initiateAgeVerificationV2 } = initiateAgeVerificationV21);
  let closure_8 = onComplete.useRef(false);
  [c9, c10] = methods(onComplete.useState(null), 2);
  const tmp9 = methods(onComplete.useState(null), 2);
  const useCallback = onComplete.useCallback;
  let closure_0 = modalSessionId(function*(arg0, value) {
    let closure_1;
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        c6 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            if (!ref.current) {
              const tmp21 = closure_0(onComplete[21]);
              const trackAgeVerificationModalClicked = tmp21.trackAgeVerificationModalClicked;
              const result = trackAgeVerificationModalClicked(c3, closure_0(onComplete[21]).AgeVerificationModalVersion.EXPRESSIVE_V2, closure_0(onComplete[21]).AgeVerificationModalCta.METHOD_SELECT, tmp44.method);
              if (memo(closure_0)) {
                const tmp19Result = closure_0(onComplete[22]);
                const result1 = tmp19Result.releaseAgeVerificationCustomTab();
                const tmp19Result2 = closure_0(onComplete[23]);
                const result2 = tmp19Result2.closeAgeVerificationAuthSession();
                ref.current = true;
                closure_1_10(tmp45);
                c5 = 1;
                c3 = 2;
                c6 = 1;
                const obj4 = { value: initiateAgeVerificationV2(closure_0), done: false };
                return obj4;
              } else {
                let APP_STORE_VERIFICATION;
                const navigate = closure_0.navigate;
                if (closure_0.method === closure_0(onComplete[7]).AgeAssuranceMethod.GOOGLE_WALLET) {
                  APP_STORE_VERIFICATION = constants.GOOGLE_WALLET_VERIFICATION;
                } else {
                  APP_STORE_VERIFICATION = constants.APP_STORE_VERIFICATION;
                }
                navigate(APP_STORE_VERIFICATION);
              }
            }
          }
        } else if (1 === tmp4) {
          c5 = 0;
          ref.current = false;
          closure_1_10(null);
          throw closure_4;
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          ref.current = false;
          closure_1_10(null);
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c5 = 0;
          ref.current = false;
          closure_1_10(null);
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp37) {
        closure_4 = tmp37;
        if (0 === c5) {
          c6 = 3;
          throw tmp37;
        } else {
          c3 = 1;
        }
      }
    }
  });
  const items1 = [navigation, initiateAgeVerificationV2, modalSessionId];
  closure_11 = useCallback(function() {
    return closure_0(...arguments);
  }, items1);
  let obj5 = navigation(onComplete[22]);
  const isAgeVerificationCustomTabOpen = obj5.useIsAgeVerificationCustomTabOpen();
  let obj6 = navigation(onComplete[22]);
  const items2 = [methods];
  const ageVerificationCustomTabCopy = obj6.useAgeVerificationCustomTabCopy();
  const memo = onComplete.useMemo(() => {
    let externalWindow;
    const found = methods.find((externalWindow) => null != externalWindow.externalWindow);
    if (found != null) {
      externalWindow = found.externalWindow;
    }
    return externalWindow;
  }, items2);
  const effect = onComplete.useEffect(() => {
    const obj = navigation(onComplete[22]);
    const result = obj.resumeAgeVerificationCustomTab();
  }, []);
  const items3 = [memo];
  const effect1 = onComplete.useEffect(() => {
    if (null != memo) {
      const obj = AgeVerificationCustomTab;
      const result = obj.setAgeVerificationCustomTabCopy(tmp);
    }
  }, items3);
  const items4 = [onComplete];
  const callback1 = onComplete.useCallback(() => {
    const obj = AgeVerificationUtils;
    if (obj.isAgeVerified()) {
      const tmpResult = AgeVerificationCustomTab;
      if (tmpResult.getIsAgeVerificationCustomTabAwaitingResult()) {
        const tmpResult6 = AgeVerificationCustomTab;
        if (!tmpResult6.getIsAgeVerificationCustomTabOpen()) {
          const tmpResult7 = AgeVerificationCustomTab;
          const result = tmpResult7.releaseAgeVerificationCustomTab();
          callback();
        }
      }
      const tmpResult8 = AgeVerificationAuthSession;
      let isAgeVerificationAuthSessionAwaitingResult = tmpResult8.getIsAgeVerificationAuthSessionAwaitingResult();
      if (isAgeVerificationAuthSessionAwaitingResult) {
        const tmpResult9 = AgeVerificationAuthSession;
        isAgeVerificationAuthSessionAwaitingResult = !tmpResult9.getIsAgeVerificationAuthSessionOpen();
      }
      if (isAgeVerificationAuthSessionAwaitingResult) {
        const tmpResult10 = AgeVerificationAuthSession;
        const result1 = tmpResult10.closeAgeVerificationAuthSession();
        callback();
      }
    }
  }, items4);
  let obj7 = navigation(onComplete[24]);
  const watchAgeVerificationStatusChange = obj7.useWatchAgeVerificationStatusChange(callback1);
  const obj8 = navigation(onComplete[23]);
  const isAgeVerificationAuthSessionOpen = obj8.useIsAgeVerificationAuthSessionOpen();
  const ref = onComplete.useRef(isAgeVerificationCustomTabOpen);
  const ref2 = onComplete.useRef(isAgeVerificationAuthSessionOpen);
  const items5 = [isAgeVerificationCustomTabOpen, callback1];
  const effect2 = onComplete.useEffect(() => {
    let current = ref.current;
    const tmp = ref;
    if (current) {
      current = !isAgeVerificationCustomTabOpen;
    }
    if (current) {
      callback1();
    }
    tmp.current = isAgeVerificationCustomTabOpen;
  }, items5);
  const items6 = [isAgeVerificationAuthSessionOpen, callback1];
  const effect3 = onComplete.useEffect(() => {
    let current = ref2.current;
    const tmp = ref2;
    if (current) {
      current = !isAgeVerificationAuthSessionOpen;
    }
    if (current) {
      callback1();
    }
    tmp.current = isAgeVerificationAuthSessionOpen;
  }, items6);
  if (isAgeVerificationCustomTabOpen) {
    const obj9 = { copy: ageVerificationCustomTabCopy };
    tmp20Result = tmp20(onClose(tmp3[25]), obj9);
  } else {
    const ModalScreen = tmp2(tmp3[26]).ModalScreen;
    let tmp21 = c10;
    const ModalContent = tmp2(tmp3[27]).ModalContent;
    const obj10 = { align: "stretch", spacing: 24, style: tmp.container, children: items9 };
    let Stack = tmp2(tmp3[28]).Stack;
    const Stack2 = tmp2(tmp3[28]).Stack;
    const items7 = [tmp20(tmp2(tmp3[29]).AgeVerificationSpotIllustration, { width: 150, height: 100 }), ];
    const Stack3 = tmp2(tmp3[28]).Stack;
    const obj11 = { accessibilityRole: "header", variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: tmp2Result.getAgeVerificationGetStartedTitle(entryPoint, true) };
    const Text = tmp2(tmp3[30]).Text;
    tmp2Result = tmp2(tmp3[24]);
    const items8 = [tmp20(Text, obj11), ];
    const obj12 = {
      variant: "body-md/medium",
      color: "text-subtle",
      style: tmp.header,
      children: getAgeVerificationGetStartedSubtitle(entryPoint, () => {
          const openUrl = AgeVerificationActionCreatorsDefault.openUrl;
          AgeVerificationActionCreatorsDefault;
          const obj = HelpdeskUtilsDefault;
          openUrl(obj.getArticleURL(HelpdeskArticles.AGE_VERIFICATION_LEARN_MORE));
          const trackAgeVerificationModalClicked = AgeVerificationAnalyticsUtils.trackAgeVerificationModalClicked;
          AgeVerificationAnalyticsUtils;
          const result = trackAgeVerificationModalClicked(modalSessionId, AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2, AgeVerificationAnalyticsUtils.AgeVerificationModalCta.LEARN_MORE);
        }, undefined, fn, true)
    };
    const Text2 = tmp2(tmp3[30]).Text;
    const tmp2Result2 = tmp2(tmp3[24]);
    fn = undefined;
    getAgeVerificationGetStartedSubtitle = tmp2Result2.getAgeVerificationGetStartedSubtitle;
    if (shouldShowExpressiveModalSubtitleAlt) {
      fn = () => {
        const obj = AgeVerificationActionCreatorsDefault;
        obj.openUrl(TRUSTED_PROVIDERS_URL);
        const trackAgeVerificationModalClicked = AgeVerificationAnalyticsUtils.trackAgeVerificationModalClicked;
        AgeVerificationAnalyticsUtils;
        const result = trackAgeVerificationModalClicked(modalSessionId, AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2, AgeVerificationAnalyticsUtils.AgeVerificationModalCta.TRUSTED_PROVIDERS);
      };
    }
    const obj13 = { align: "center", justify: "center", spacing: 16, children: items7 };
    const obj14 = { align: "center", justify: "center", spacing: 8, children: items8 };
    items8[1] = c9(Text2, obj12);
    items7[1] = tmp21(Stack3, obj14);
    items9 = [tmp21(Stack2, obj13), , , ];
    let tmp20Result6 = loading;
    if (tmp20Result6) {
      const obj15 = { align: "center", justify: "center", style: tmp.loadingContainer, children: c9(c6, { size: "large" }) };
      const Stack4 = tmp2(tmp3[28]).Stack;
      tmp20Result6 = tmp20(Stack4, obj15);
    }
    items9[1] = tmp20Result6;
    let tmp21Result = !loading;
    if (tmp21Result) {
      let tmp20Result7 = tmp6;
      const Stack5 = tmp2(tmp3[28]).Stack;
      if (availableMethodsV2.length > 0) {
        tmp20Result7 = null != outageBannerMessage;
      }
      if (tmp20Result7) {
        const obj16 = { type: "warning", message: outageBannerMessage, role: "status" };
        tmp20Result7 = tmp20(tmp2(tmp3[33]).InlineNotice, obj16);
      }
      const items10 = [tmp20Result7, tmp20(onClose(tmp3[34]), {}), , ];
      let tmp20Result8 = !tmp6;
      if (tmp20Result8) {
        const obj17 = { style: tmp.emptyContainer, children: c9(InlineNotice, obj18) };
        const Stack6 = tmp2(tmp3[28]).Stack;
        InlineNotice = tmp2(tmp3[33]).InlineNotice;
        const intl = tmp2(tmp3[35]).intl;
        const string = intl.string;
        const tmp30Result = onClose(tmp3[36]);
        obj18 = { type: "critical", message: string(error ? tmp30Result.Bkmk4Y : tmp30Result.cR6336), role: "alert", action: obj19 };
        obj19 = { text: intl2.string(onClose(tmp3[36]).hDvmYP), onPress: refetch };
        intl2 = tmp2(tmp3[35]).intl;
        tmp20Result8 = tmp20(Stack6, obj17);
      }
      items10[2] = tmp20Result8;
      let tmp20Result9 = tmp6;
      if (tmp20Result9) {
        const obj20 = {
          hasIcons: true,
          children: availableMethodsV2.map((children) => {
                  let KeyIcon;
                  let Stack;
                  let items;
                  let tmp14;
                  let tmp17;
                  let tmp4;
                  let tmp5;
                  let tmp5Result;
                  let closure_0 = children;
                  const method = children.method;
                  if (navigation(onComplete[7]).AgeAssuranceMethod.FACIAL_AGE_ESTIMATION === method) {
                    KeyIcon = tmp(tmp2[8]).VideoSelfieIcon;
                  } else if (navigation(onComplete[7]).AgeAssuranceMethod.ID_SELFIE_MATCH === method) {
                    KeyIcon = tmp(tmp2[9]).IdCardIcon;
                  } else if (navigation(onComplete[7]).AgeAssuranceMethod.GOOGLE_WALLET === method) {
                    KeyIcon = tmp(tmp2[10]).GoogleNeutralIcon;
                  } else if (navigation(onComplete[7]).AgeAssuranceMethod.OS_SIGNAL === method) {
                    let GoogleNeutralIcon;
                    const tmpResult = navigation(onComplete[11]);
                    if (tmpResult.isIOS()) {
                      GoogleNeutralIcon = tmp(tmp2[12]).AppleNeutralIcon;
                    } else {
                      GoogleNeutralIcon = tmp(tmp2[10]).GoogleNeutralIcon;
                    }
                    KeyIcon = GoogleNeutralIcon;
                  } else if (navigation(onComplete[7]).AgeAssuranceMethod.CREDIT_CARD === method) {
                    KeyIcon = tmp(tmp2[13]).CreditCardIcon;
                  } else if (navigation(onComplete[7]).AgeAssuranceMethod.AGE_KEY === method) {
                    KeyIcon = tmp(tmp2[14]).KeyIcon;
                  }
                  if (null != KeyIcon) {
                    const obj = { IconComponent: KeyIcon, variant: "secondary" };
                    tmp4 = _undefined(tmp(tmp2[38]).TableRow.Icon, obj);
                    tmp5 = _undefined;
                  } else if (null != children.icon) {
                    const obj2 = { icon: children.icon };
                    tmp4 = _undefined(onClose(tmp2[39]), obj2);
                    tmp5 = _undefined;
                  } else {
                    const obj3 = { IconComponent: navigation(onComplete[40]).UnknownGameIcon, variant: "secondary" };
                    const Icon = tmp(tmp2[38]).TableRow.Icon;
                    tmp4 = _undefined(Icon, obj3);
                    tmp5 = _undefined;
                  }
                  const combined = "" + children.method + "-" + children.vendor;
                  const TableRow = tmp(tmp2[38]).TableRow;
                  const tmp10 = _undefined;
                  if (_undefined === combined) {
                    tmp5Result = tmp5(c6, {});
                  } else {
                    const obj4 = { size: "md", color: onClose(onComplete[16]).colors.INTERACTIVE_ICON_DEFAULT };
                    const ChevronSmallRightIcon = tmp(tmp2[41]).ChevronSmallRightIcon;
                    tmp5Result = tmp5(ChevronSmallRightIcon, obj4);
                  }
                  const obj5 = {
                    trailing: tmp5Result,
                    disabled: tmp14,
                    icon: tmp4,
                    label: children.title,
                    subLabel: tmp17(Stack, { direction: "vertical", spacing: 4, children: items }),
                    onPress() {
                      return closure_11(children, combined);
                    }
                  };
                  tmp14 = null != tmp10;
                  if (!tmp14) {
                    let tmp15 = c6;
                    if (tmp15) {
                      tmp15 = children.method !== tmp(tmp2[7]).AgeAssuranceMethod.GOOGLE_WALLET && children.method !== tmp(tmp2[7]).AgeAssuranceMethod.OS_SIGNAL;
                      const tmp16 = children.method !== tmp(tmp2[7]).AgeAssuranceMethod.GOOGLE_WALLET && children.method !== tmp(tmp2[7]).AgeAssuranceMethod.OS_SIGNAL;
                    }
                    tmp14 = tmp15;
                  }
                  Stack = tmp(tmp2[28]).Stack;
                  items = [, ];
                  const obj6 = { variant: "body-sm/normal", color: "text-muted", children: children.description };
                  items[0] = tmp5(navigation(onComplete[30]).Text, obj6);
                  let tmp5Result2 = null != children.providedBy;
                  tmp17 = c10;
                  if (tmp5Result2) {
                    const obj7 = { variant: "body-sm/normal", color: "text-muted", children: children.providedBy };
                    tmp5Result2 = tmp5(tmp(tmp2[30]).Text, obj7);
                  }
                  items[1] = tmp5Result2;
                  return tmp5(TableRow, obj5, combined);
                })
        };
        const TableRowGroup = tmp2(tmp3[37]).TableRowGroup;
        tmp20Result9 = tmp20(TableRowGroup, obj20);
      }
      const obj21 = { direction: "vertical", spacing: 12, children: items10 };
      items10[3] = tmp20Result9;
      tmp21Result = tmp21(Stack5, obj21);
    }
    items9[2] = tmp21Result;
    let tmp20Result10 = !loading && tmp6 && null != footerMessage;
    if (tmp20Result10) {
      const obj22 = { variant: "body-sm/normal", color: "text-subtle", style: tmp.footer, children: footerMessage };
      tmp20Result10 = tmp20(tmp2(tmp3[30]).Text, obj22);
    }
    const obj23 = { children: c9(ModalContent, obj24) };
    items9[3] = tmp20Result10;
    obj24 = { children: tmp21(Stack, obj10) };
    tmp20Result = tmp20(ModalScreen, obj23);
  }
  return tmp20Result;
}
const ActivityIndicator = react_native.ActivityIndicator;
const TRUSTED_PROVIDERS_URL = AgeVerificationConstants.TRUSTED_PROVIDERS_URL;
const HelpdeskArticles = Constants.HelpdeskArticles;
({ jsx: c9, jsxs: c10 } = Fragment);
let createStyles = createStyles_mod;
let obj = { headerStyle: obj2, container: { alignSelf: "stretch" }, header: { textAlign: "center" }, loadingContainer: obj3, emptyContainer: obj4, footer: { textAlign: "center" } };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, shadowColor: "transparent" };
createStyles = createStyles.createStyles;
obj3 = { marginTop: nativeDefault.space.PX_24 };
obj4 = { marginTop: nativeDefault.space.PX_24 };
let closure_11 = createStyles(obj);
const constants = { METHODS: "METHODS", GOOGLE_WALLET_VERIFICATION: "GOOGLE_WALLET_VERIFICATION", APP_STORE_VERIFICATION: "APP_STORE_VERIFICATION" };
let result = size.fileFinishedImporting("modules/age_assurance/native/AgeVerificationExpressiveV2Modal.tsx");

export default function AgeVerificationExpressiveV2Modal(entryPoint) {
  let intl;
  entryPoint = entryPoint.entryPoint;
  const onClose = entryPoint.onClose;
  const onComplete = entryPoint.onComplete;
  const tmp = closure_11();
  let closure_3 = tmp;
  const memo = react.useMemo(() => {
    const obj = entryPoint(onComplete[46]);
    return obj.v4();
  }, []);
  const items = [tmp, memo, entryPoint, onClose, onComplete];
  const items1 = [memo, entryPoint];
  const memo1 = react.useMemo(() => {
    let obj3;
    let obj5;
    let obj7;
    let closure_0 = memo;
    closure_3 = onComplete;
    function closeModal() {
      const arr = entryPoint(onClose[42]);
      arr.pop();
      closure_2();
    }
    let obj = {};
    const METHODS = constants.METHODS;
    const obj2 = {
      headerStyle: closure_3.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: obj3.getHeaderCloseButton(closeModal),
      render(arg0, navigation) {
        const obj = { entryPoint, navigation, onClose: closeModal, onComplete, modalSessionId };
        return closure_2_9(closure_2_14, obj);
      }
    };
    obj[METHODS] = obj2;
    obj3 = NavigatorHeader;
    const GOOGLE_WALLET_VERIFICATION = constants.GOOGLE_WALLET_VERIFICATION;
    const obj4 = {
      headerStyle: closure_3.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: obj5.getHeaderBackButton(),
      render() {
        const obj = { onClose: closeModal, onComplete, modalSessionId };
        return closure_2_9(entryPoint(onClose[44]), obj);
      }
    };
    obj[GOOGLE_WALLET_VERIFICATION] = obj4;
    obj5 = NavigatorHeader;
    const APP_STORE_VERIFICATION = constants.APP_STORE_VERIFICATION;
    const obj6 = {
      headerStyle: closure_3.headerStyle,
      headerTitle() {
        return null;
      },
      headerLeft: obj7.getHeaderBackButton(),
      render() {
        const obj = { onClose: closeModal, modalSessionId };
        return closure_2_9(entryPoint(onClose[45]), obj);
      }
    };
    obj[APP_STORE_VERIFICATION] = obj6;
    obj7 = NavigatorHeader;
    return obj;
  }, items);
  const effect = react.useEffect(() => {
    const obj = AgeVerificationAnalyticsUtils;
    const result = obj.trackAgeVerificationModalViewed(memo, AgeVerificationAnalyticsUtils.AgeVerificationModalVersion.EXPRESSIVE_V2, entryPoint);
  }, items1);
  let obj = { screens: memo1, initialRouteName: constants.METHODS, headerBackTitle: intl.string(entryPoint(onComplete[35]).t["13/7kX"]) };
  const Navigator = entryPoint(onComplete[47]).Navigator;
  intl = entryPoint(onComplete[35]).intl;
  return closure_9(Navigator, obj);
};
