// Module ID: 19739
// Function ID: 19740
// Name: ConjureAddToServerScene
// Dependencies: [19, 17, 5453, 21, 5299, 575, 19384, 2029, 1189, 1508, 504, 10955, 19385, 1509, 19429, 6958, 1636, 8950, 5818, 19436, 8173, 6956, 1114, 5827, 4434, 1382, 1650, 5854, 671, 5841, 2]
// Exports: default

// Module 19739 (ConjureAddToServerScene)
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import ConjureChatHeader from "ConjureChatHeader" /* 19384 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5453 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let closure_1, dependencyMap, importDefault, navigation;

let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
function AndroidReviewScrollView(isAtDescriptionEnd) {
  let closure_3;
  isAtDescriptionEnd = isAtDescriptionEnd.isAtDescriptionEnd;
  importDefault = undefined;
  let ref;
  react = undefined;
  function revealInput() {
    const current = ref.current;
    let State = isAtDescriptionEnd(ref[8]).RNTextInput.State;
    const result = State.currentlyFocusedInput();
    closure_1 = result;
    let tmp2 = 0 !== closure_1;
    if (tmp2) {
      tmp2 = null != current;
    }
    if (tmp2) {
      tmp2 = null != result;
    }
    if (tmp2) {
      const nativeScrollRef = current.getNativeScrollRef();
      if (nativeScrollRef != null) {
        nativeScrollRef.measureInWindow((arg0, arg1, arg2, arg3) => {
          let closure_0 = arg1;
          closure_1 = arg3;
          closure_1.measureInWindow((arg0, arg1, arg2, arg3) => {
            const State = native.RNTextInput.State;
            if (State.currentlyFocusedInput() === closure_1) {
              if (arg3 <= closure_1) {
                const sum = arg1 + arg3;
                const diff = sum + nativeDefault.space.PX_16 - (closure_0 + tmp16);
                if (diff > 0) {
                  const obj2 = { y: ref.current + diff, animated: false };
                  current.scrollTo(obj2);
                } else {
                  const tmp8 = arg1 < closure_0 && arg3 < closure_1;
                  if (tmp8) {
                    const obj = { y: ref.current + arg1 - closure_0, animated: false };
                    current.scrollTo(obj);
                  }
                }
              }
            }
          });
        });
      }
    }
  }
  const merged = Object.assign(isAtDescriptionEnd, Object.assign({ isAtDescriptionEnd: 0 }));
  let tmp2 = require("useSystemKeyboardHeight")();
  importDefault = tmp2;
  const tmp3 = closure_11(tmp2);
  ref = react.useRef(null);
  react = react.useRef(0);
  let obj = {
    ref,
    style: tmp3.scroll,
    removeClippedSubviews: false,
    onLayout: revealInput,
    onFocus: revealInput,
    onContentSizeChange: revealInput,
    scrollEventThrottle: 16,
    onScroll(nativeEvent) {
      closure_3.current = nativeEvent.nativeEvent.contentOffset.y;
    }
  };
  const merged1 = Object.assign(merged);
  return closure_8(closure_5, obj);
}
function AddToServerPage(project) {
  let ArrowLargeLeftIcon;
  let IconButton;
  let disabled;
  let entryPoint;
  let handlePublish;
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let keepGrowingInputVisible;
  let obj10;
  let obj9;
  let onConjureCover;
  let onConjureIcon;
  let onLayout;
  let publish;
  let ref;
  let saveError;
  let tmp14Result;
  project = project.project;
  navigation = undefined;
  let review;
  let top;
  let ref1;
  let tmp = navigation;
  let tmp2 = top;
  ({ publish, entryPoint } = project);
  let obj = navigation(top[9]);
  navigation = obj.useNavigation();
  const obj2 = navigation(top[13]);
  const isFocused = obj2.useIsFocused();
  const obj3 = {
    open: isFocused,
    close() {
      return navigation.goBack();
    }
  };
  const tmp6 = review(top[14])(project, publish, entryPoint, obj3);
  review = tmp6.review;
  ({ saveError, disabled, handlePublish, onConjureIcon, onConjureCover } = tmp6);
  const obj4 = navigation(top[15]);
  obj4.useNavigatorBackPressHandler(() => review.saving);
  const items = [navigation, review.saving];
  const layoutEffect = ref1.useLayoutEffect(() => {
    const obj = { gestureEnabled: !review.saving };
    navigation.setOptions(obj);
  }, items);
  const rect = review(top[16])();
  top = rect.top;
  const bottom = rect.bottom;
  ref1 = ref1.useRef(null);
  ref = ref1.useRef(0);
  const tmp10 = review(top[17])();
  const height = tmp10.height;
  let num = 0;
  ({ ref, onLayout } = tmp10);
  const tmp11 = closure_10;
  if (undefined !== height) {
    num = height;
  }
  const tmp11Result = tmp11(top, bottom, num);
  const tmpResult = tmp(tmp2[18]);
  const token = tmpResult.useToken(tmp5(tmp2[5]).colors.BACKGROUND_BASE_LOWEST);
  const obj5 = {
    review,
    onConjureIcon,
    onConjureCover,
    onDescriptionSelectionChange(current) {
      ref.current = current;
    }
  };
  const tmp15 = closure_8(review(tmp2[19]), obj5);
  const obj6 = { style: tmp11Result.page, children: items2 };
  const obj7 = { style: tmp11Result.header, children: items1 };
  const obj8 = { style: tmp11Result.back, children: closure_8(IconButton, obj9) };
  obj9 = {
    variant: "tertiary",
    size: "md",
    icon: closure_8(ArrowLargeLeftIcon, obj10),
    accessibilityLabel: intl.string(tmp(tmp2[22]).t["13/7kX"]),
    disabled: review.saving,
    onPress() {
      return navigation.goBack();
    }
  };
  IconButton = tmp(tmp2[20]).IconButton;
  obj10 = { size: "md", color: review(tmp2[5]).colors.INTERACTIVE_ICON_DEFAULT };
  ArrowLargeLeftIcon = tmp(tmp2[21]).ArrowLargeLeftIcon;
  intl = tmp(tmp2[22]).intl;
  items1 = [closure_8(closure_6, obj8), ];
  const obj11 = { variant: "body-md/medium", color: "text-strong", accessibilityRole: "header", children: intl2.string(review(tmp2[24]).bf78Om) };
  const Text = tmp(tmp2[23]).Text;
  intl2 = tmp(tmp2[22]).intl;
  items1[1] = closure_8(Text, obj11);
  items2 = [closure_9(closure_6, obj7), , ];
  const tmpResult2 = tmp(tmp2[25]);
  if (tmpResult2.isIOS()) {
    const obj12 = { ref: ref1, contentContainerStyle: tmp11Result.content, onContentSizeChange: keepGrowingInputVisible, keyboardShouldPersistTaps: "handled", bottomOffset: review(tmp2[5]).space.PX_16, children: tmp15 };
    keepGrowingInputVisible = undefined;
    const KeyboardAwareScrollView = tmp(tmp2[26]).KeyboardAwareScrollView;
    if (isFocused) {
      keepGrowingInputVisible = function keepGrowingInputVisible() {
        const metricsResult = ref.metrics();
        navigation = metricsResult;
        const State = navigation(top[8]).RNTextInput.State;
        const result = State.currentlyFocusedInput();
        review = result;
        let tmp2 = null != metricsResult && null != result;
        if (tmp2) {
          result.measureInWindow((arg0, arg1, arg2, arg3) => {
            const diff = navigation.screenY - top;
            const diff1 = diff - ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT;
            const tmp = navigation;
            const tmp2 = top;
            if (arg3 <= diff1 - nativeDefault.space.PX_16) {
              const sum = arg1 + arg3;
              if (sum + nativeDefault.space.PX_16 > tmp.screenY) {
                const sum1 = tmp2 + ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT;
                const current = ref1.current;
                if (current != null) {
                  review = current.scrollResponderScrollNativeHandleToKeyboard(review, tmp13, true);
                }
              }
            }
          });
        }
      };
    }
    tmp14Result = tmp14(KeyboardAwareScrollView, obj12);
  } else {
    const obj13 = {
      isAtDescriptionEnd() {
          return ref.current >= review.identity.description.length;
        },
      contentContainerStyle: tmp11Result.content,
      keyboardShouldPersistTaps: "handled",
      children: tmp15
    };
    tmp14Result = tmp14(AndroidReviewScrollView, obj13);
  }
  items2[1] = tmp14Result;
  const obj14 = { style: tmp11Result.footer, pointerEvents: "box-none", children: items4 };
  const obj15 = { style: tmp11Result.fade, colors: items3, pointerEvents: "none" };
  const tmp5Result = review(tmp2[27]);
  items3 = [, ];
  const obj18 = review(tmp2[28])(token);
  const alphaResult = obj18.alpha(0);
  items3[0] = alphaResult.hex();
  items3[1] = token;
  items4 = [tmp14(tmp5Result, obj15), ];
  let tmp14Result2 = null;
  const obj16 = { ref, onLayout, style: tmp11Result.actions, children: items5 };
  if (null != saveError) {
    const obj17 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: saveError };
    tmp14Result2 = tmp14(tmp(tmp2[23]).Text, obj17);
  }
  items5 = [tmp14Result2, ];
  const obj19 = { variant: "primary", size: "lg", text: intl3.string(review(tmp2[24]).eayJhs), disabled, onPress: handlePublish };
  const Button = tmp(tmp2[29]).Button;
  intl3 = tmp(tmp2[22]).intl;
  if (!disabled) {
    disabled = review.saving;
  }
  items5[1] = closure_8(Button, obj19);
  items4[1] = closure_9(closure_6, obj16);
  items2[2] = closure_9(closure_6, obj14);
  return closure_9(closure_6, obj6);
}
let react = react_mod;
({ Keyboard: closure_4, ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles((paddingTop, arg1, arg2) => {
  const obj = { page: { flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST }, header: { minHeight: ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT, justifyContent: "center", alignItems: "center", paddingHorizontal: nativeDefault.space.PX_48 + nativeDefault.space.PX_8 }, back: { position: "absolute", start: nativeDefault.space.PX_8 }, content: { paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_24, paddingBottom: arg2 + nativeDefault.space.PX_24, gap: nativeDefault.space.PX_32 }, footer: { position: "absolute", bottom: 0, left: 0, right: 0 }, fade: { height: nativeDefault.space.PX_32 }, actions: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: Math.max(arg1, nativeDefault.space.PX_16), gap: nativeDefault.space.PX_12 } };
  ({ flex: 1, paddingTop, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST });
  ({ minHeight: ConjureChatHeader.CONJURE_EDITOR_HEADER_HEIGHT, justifyContent: "center", alignItems: "center", paddingHorizontal: nativeDefault.space.PX_48 + nativeDefault.space.PX_8 });
  ({ position: "absolute", start: nativeDefault.space.PX_8 });
  ({ paddingTop: nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_24, paddingBottom: arg2 + nativeDefault.space.PX_24, gap: nativeDefault.space.PX_32 });
  ({ height: nativeDefault.space.PX_32 });
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: Math.max(arg1, nativeDefault.space.PX_16), gap: nativeDefault.space.PX_12 });
  return obj;
});
createStyles = createStyles_mod;
let closure_11 = createStyles.createStyles((marginBottom) => {
  const obj = { scroll: obj2 };
  return obj;
});
let result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerScene.tsx");

export default function ConjureAddToServerScene(projectId) {
  let closure_2;
  let entryPoint;
  let guildId;
  projectId = projectId.projectId;
  ({ guildId, entryPoint } = projectId);
  const obj = projectId(1508);
  navigation = obj.useNavigation();
  const items = [ConjureProjectStore];
  const items1 = [projectId];
  const obj2 = projectId(504);
  const stateFromStores = obj2.useStateFromStores(items, () => ConjureProjectStore.getProject(projectId), items1);
  const obj3 = { guildId, platform: projectId(19385).CONJURE_NATIVE_PUBLISH_PLATFORM };
  const tmp3 = navigation(10955);
  const tmp3Result = tmp3(projectId, obj3);
  dependencyMap = tmp5;
  const items2 = [navigation, null == stateFromStores || null == tmp3Result];
  const effect = react.useEffect(() => {
    const isFocusedResult = closure_2 && navigation.isFocused();
    if (isFocusedResult) {
      navigation.goBack();
    }
  }, items2);
  let tmp7 = null;
  if (null != stateFromStores) {
    tmp7 = null;
    if (null != tmp3Result) {
      const obj4 = { project: stateFromStores, publish: tmp3Result, entryPoint };
      tmp7 = closure_8(AddToServerPage, obj4);
    }
  }
  return tmp7;
};
