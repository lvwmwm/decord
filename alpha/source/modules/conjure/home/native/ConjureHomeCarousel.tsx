// Module ID: 19476
// Function ID: 19477
// Name: ConjureHomeCarousel
// Dependencies: [19, 17, 5245, 2124, 1071, 21, 575, 5244, 19477, 1659, 19480, 5958, 1416, 5762, 17082, 19481, 19489, 504, 1507, 8877, 1113, 4381, 2]

// Module 19476 (ConjureHomeCarousel)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import _mod1659 from "module_1659" /* 1659 */;
import Text_Text from "Text/Text" /* 5762 */;
import conjureHomeCategoryIconsDefault from "conjureHomeCategoryIcons" /* 19477 */;
import conjureHomeCarouselFan from "conjureHomeCarouselFan" /* 19480 */;
import conjureHomeInspirationArt from "conjureHomeInspirationArt" /* 19481 */;
import conjureHomeInspirationEntries from "conjureHomeInspirationEntries" /* 19489 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

let obj1;

let c9;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let size;
let size1;
let tmp2;
const _modDef1659 = tmp2(1659);
const FastImageDefault = tmp2(5958);
const LocalSvgDefault = tmp2(17082);
const conjureHomeInspirationArtDefault = tmp2(19481);
let View = react_native.View;
const AppStates = Constants.AppStates;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = 240 + nativeDefault.space.PX_24;
const sum = 36 + 2 * nativeDefault.space.PX_6 + 2;
const sum1 = sum + nativeDefault.space.PX_12;
const PX_24 = nativeDefault.space.PX_24;
let createStyles = createStyles_mod;
let obj = { carousel: obj2, item: rect, promptRow: obj3, avatar: size, bubble: obj4, card: obj5, thumbnail: obj6, backdrop: { position: "absolute", top: 0, left: 0 }, footer: obj7, categoryIcon: size1, footerText: { flex: 1 } };
obj2 = { height: sum1 + 135 + 54 + PX_24, overflow: "hidden" };
rect = { position: "absolute", top: 0, left: 0, width: 240, gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8 };
size = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, borderRadius: nativeDefault.radii.round };
obj4 = { flex: 1, height: sum, paddingVertical: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_10, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj5 = { overflow: "hidden", borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { height: 135, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10, padding: nativeDefault.space.PX_10 };
size1 = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
let closure_11 = createStyles(obj);
let closure_12 = { code: "(function ConjureHomeCarouselTsx1(){let[wrapConjureHomeCarouselDistance,index,STEP,offset,loop,conjureHomeCarouselFan,viewportWidth,CARD_WIDTH]=this.__closure;const distance=wrapConjureHomeCarouselDistance(index*STEP,offset.get(),loop);const{angleDeg:angleDeg,dropPx:dropPx}=conjureHomeCarouselFan(distance/STEP,STEP);return{transform:[{translateX:viewportWidth/2-CARD_WIDTH/2+distance},{translateY:dropPx},{rotate:angleDeg+\"deg\"}]};})" };
let closure_13 = react.memo(function ConjureHomeCarouselItem(inspiration) {
  let count;
  let index;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let makeSource;
  let obj10;
  let obj5;
  let offset;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp5Result3;
  let tmp5Result4;
  let tmp7;
  let tmp8;
  let tmp9;
  let viewportWidth;
  inspiration = inspiration.inspiration;
  ({ index, count, offset, viewportWidth } = inspiration);
  const tmp = closure_11();
  let tmp2 = importDefault;
  let tmp3 = dependencyMap;
  let items = [closure_12, , , , , , , , ];
  const tmp4 = conjureHomeCategoryIconsDefault[inspiration.category];
  const useAnimatedStyle = _mod1659.useAnimatedStyle;
  _mod1659;
  items[1] = conjureHomeCarouselFan.wrapConjureHomeCarouselDistance;
  items[2] = index;
  items[3] = closure_10;
  items[4] = offset;
  items[5] = closure_10 * count;
  items[6] = conjureHomeCarouselFan.conjureHomeCarouselFan;
  items[7] = viewportWidth;
  items[8] = 240;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items;
  class ConjureHomeCarouselTsx1 {
    constructor() {
      result = closure_1 * closure_2;
      tmp2 = closure_0(result, closure_3.get(), closure_4);
      tmp3 = closure_5(tmp2 / closure_2, closure_2);
      obj = { transform: null };
      obj1 = { translateX: closure_6 / 2 - closure_7 / 2 + tmp2 };
      items = [, , ];
      items[0] = obj1;
      items[1] = { translateY: tmp3.dropPx };
      obj4 = { rotate: "" + tmp3.angleDeg + "deg" };
      items[2] = obj4;
      obj.transform = items;
      return obj;
    }
  }
  const items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  ConjureHomeCarouselTsx1.__closure = items1;
  ConjureHomeCarouselTsx1.__workletHash = 12886890817383;
  ConjureHomeCarouselTsx1.__initData = tmp7;
  const animatedStyle = useAnimatedStyle(ConjureHomeCarouselTsx1);
  let obj = { style: items2, children: items4 };
  items2 = [tmp.item, animatedStyle];
  let obj2 = { style: tmp.promptRow, children: items3 };
  View = _modDef1659.View;
  const obj3 = { style: tmp.avatar, source: makeSource(tmp5Result3.getDefaultAvatarURL(undefined, inspiration.authorAvatarSeed)) };
  const tmp2Result = FastImageDefault;
  makeSource = AvatarUtils.makeSource;
  AvatarUtils;
  tmp5Result3 = AvatarUtils;
  items3 = [metroImportAll(tmp2Result, obj3), ];
  const obj4 = { style: tmp.bubble, children: metroImportAll(Text_Text.Text, obj5) };
  obj5 = { variant: "body-sm/medium", color: "text-strong", lineClamp: 2, children: inspiration.shortPrompt };
  items3[1] = metroImportAll(View, obj4);
  items4 = [React4(View, obj2), ];
  const obj6 = { style: tmp.card, children: items6 };
  const obj7 = { style: tmp.thumbnail, children: items5 };
  size = { asset: conjureHomeInspirationArt.CONJURE_HOME_INSPIRATION_BACKDROP, width: "100%", height: "100%", style: tmp.backdrop };
  const tmp2Result3 = LocalSvgDefault;
  items5 = [metroImportAll(tmp2Result3, size), ];
  const size1 = { asset: conjureHomeInspirationArtDefault[inspiration.id], width: "100%", height: "100%" };
  const tmp2Result4 = LocalSvgDefault;
  items5[1] = metroImportAll(tmp2Result4, size1);
  items6 = [React4(View, obj7), ];
  const obj8 = { style: tmp.footer, children: items7 };
  const obj9 = { style: tmp.categoryIcon, children: metroImportAll(tmp4, obj10) };
  obj10 = { size: "sm", color: nativeDefault.colors.ICON_STRONG };
  items7 = [metroImportAll(View, obj9), ];
  const obj11 = { style: tmp.footerText, children: items8 };
  items8 = [, ];
  const obj12 = { variant: "body-md/semibold", color: "text-strong", lineClamp: 1, children: inspiration.name };
  items8[0] = metroImportAll(Text_Text.Text, obj12);
  const obj13 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, children: tmp5Result4.conjureHomeCategoryLabel(inspiration.category) };
  const Text = tmp5(5762).Text;
  tmp5Result4 = conjureHomeInspirationEntries;
  items8[1] = metroImportAll(Text, obj13);
  items7[1] = React4(View, obj11);
  items6[1] = React4(View, obj8);
  items4[1] = React4(View, obj6);
  return React4(View, obj);
});
let closure_14 = { code: "(function ConjureHomeCarouselTsx2(frame){let[offset,CONJURE_HOME_CAROUSEL_SPEED_PX_PER_SECOND,loop]=this.__closure;var _frame$timeSincePrevi;const elapsed=(_frame$timeSincePrevi=frame.timeSincePreviousFrame)!==null&&_frame$timeSincePrevi!==void 0?_frame$timeSincePrevi:0;offset.set((offset.get()+CONJURE_HOME_CAROUSEL_SPEED_PX_PER_SECOND*elapsed/1000)%loop);})" };
const memoResult = react.memo(function ConjureHomeCarousel(onScreen) {
  let constants;
  let intl;
  let mapped;
  let onLayout;
  let ref;
  let state;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let useReducedMotion;
  let num;
  let sharedValue;
  let frameCallback;
  let closure_4;
  onScreen = onScreen.onScreen;
  let obj = frameCallback;
  const tmp = closure_11();
  const memo = frameCallback.useMemo(() => {
    const obj = memo(sharedValue[15]);
    return obj.conjureHomeCarouselEntries();
  }, []);
  const items = [AccessibilityStore];
  const obj2 = memo(sharedValue[17]);
  const stateFromStores = obj2.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const items1 = [AppStateStore];
  const obj3 = memo(sharedValue[17]);
  const stateFromStores1 = obj3.useStateFromStores(items1, () => state.getState() === constants.ACTIVE);
  const obj4 = memo(sharedValue[18]);
  const isFocused = obj4.useIsFocused();
  const tmp8 = num(sharedValue[19])();
  const width = tmp8.width;
  const tmp7 = num;
  num = 0;
  ({ ref, onLayout } = tmp8);
  if (undefined !== width) {
    num = width;
  }
  const tmp2Result = memo(sharedValue[9]);
  sharedValue = tmp2Result.useSharedValue(0);
  let result = closure_10 * memo.length;
  const items2 = [closure_14, sharedValue, , ];
  const useFrameCallback = memo(sharedValue[9]).useFrameCallback;
  items2[2] = memo(sharedValue[10]).CONJURE_HOME_CAROUSEL_SPEED_PX_PER_SECOND;
  items2[3] = result;
  let c0;
  let c1;
  let c2;
  [tmp12, tmp13, tmp14, tmp15] = items2;
  class ConjureHomeCarouselTsx2 {
    constructor(timeSincePreviousFrame) {
      num = timeSincePreviousFrame.timeSincePreviousFrame;
      if (num == null) {
        num = 0;
      }
      const result = _undefined.set((_undefined.get() + c1 * num / 1000) % c2);
    }
  }
  const items3 = [tmp13, tmp14, tmp15];
  ConjureHomeCarouselTsx2.__closure = items3;
  ConjureHomeCarouselTsx2.__workletHash = 453717571992;
  ConjureHomeCarouselTsx2.__initData = tmp12;
  frameCallback = useFrameCallback(ConjureHomeCarouselTsx2, false);
  const tmp17 = !stateFromStores && stateFromStores1 && isFocused && onScreen && num > 0;
  closure_4 = tmp17;
  const items4 = [frameCallback, tmp17];
  const effect = obj.useEffect(() => {
    frameCallback.setActive(closure_4);
  }, items4);
  const obj5 = { style: tmp.carousel, accessible: true, accessibilityLabel: intl.string(tmp7(sharedValue[21]).Qc4S39), ref, onLayout, children: mapped };
  intl = tmp2(tmp3[20]).intl;
  mapped = null;
  const tmp19 = closure_8;
  const tmp20 = closure_4;
  if (num > 0) {
    mapped = memo.map((inspiration, index) => {
      const obj = { inspiration, index, count: memo.length, offset: sharedValue, viewportWidth: num };
      return metroImportAll(closure_13, obj, inspiration.id);
    });
  }
  return tmp19(tmp20, obj5);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeCarousel.tsx");

export default memoResult;
export const CONJURE_HOME_CAROUSEL_ROOM_BELOW = PX_24;
