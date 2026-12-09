// Module ID: 18698
// Function ID: 18699
// Name: SoundboardSoundPickerCategories
// Dependencies: [19, 17, 1389, 1071, 21, 8768, 5188, 575, 6692, 6653, 1113, 11135, 5928, 18696, 9377, 6811, 1188, 6765, 8751, 6969, 504, 2179, 10022, 1633, 5782, 10702, 7572, 2]

// Module 18698 (SoundboardSoundPickerCategories)
import nativeDefault from "native" /* 575 */;
import GuildIconDefault from "GuildIcon" /* 6653 */;
import SoundboardTypes from "SoundboardTypes" /* 6692 */;
import LockIcon from "LockIcon" /* 6765 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6969 */;
import IndicatorDot from "IndicatorDot" /* 8751 */;
import ClipView from "ClipView" /* 8768 */;
import PremiumFeatureUpsellUtils from "PremiumFeatureUpsellUtils" /* 10022 */;
import AssetRegistryDefault from "AssetRegistry" /* 11135 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 18696 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

let nativeEvent;

let CATEGORY_ICON_SIZE;
let EXPRESSION_FOOTER_HEIGHT;
let NODE_MARGIN;
let NODE_SIZE;
let StyleSheet;
let c10;
let c9;
let closure_4;
let obj2;
let obj3;
let size;
let size1;
function SoundCategoryItem(style) {
  let category;
  let closure_129_0;
  let closure_129_1;
  let combined;
  let items1;
  let locked;
  let obj10;
  let obj7;
  let stringResult;
  let tmp18Result;
  let tmp21;
  let tmp5;
  let tmp6;
  ({ category, handlePressCategory: closure_129_0, index: closure_129_1, locked } = style);
  style = style.style;
  if (locked === undefined) {
    locked = false;
  }
  let flag = style.hasNewSound;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_12();
  const type = category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    const guild = category.categoryInfo.guild;
    const name = guild.name;
    const obj2 = { guild, style: tmp.guildItem };
    const tmp16 = React4(GuildIconDefault, obj2);
    tmp5 = null;
    tmp6 = null;
    tmp18Result = tmp16;
    stringResult = name;
    const tmp14 = React4;
    const tmp15 = importDefault;
    if (flag) {
      const obj3 = { style: tmp.guildItem, cutouts: items, children: tmp16 };
      tmp18Result = tmp14(tmp15(8768), obj3);
      tmp5 = null;
      tmp6 = null;
      stringResult = name;
    }
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl5 = tmp2(1113).intl;
    stringResult = intl5.string(tmp2(1113).t.y3LQCG);
    tmp5 = AssetRegistryDefault;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl4 = tmp2(1113).intl;
    stringResult = intl4.string(tmp2(1113).t["+cGVV6"]);
    const obj4 = { style: tmp.keyboardItem };
    tmp6 = React4(tmp2(5928).ClockIcon, obj4);
    tmp5 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl3 = tmp2(1113).intl;
    stringResult = intl3.string(tmp2(1113).t.Rtvk9X);
    tmp5 = AssetRegistryDefault2;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH === type) {
    const intl2 = tmp2(1113).intl;
    stringResult = intl2.string(tmp2(1113).t.sKt3xS);
    tmp5 = AssetRegistryDefault2;
    tmp6 = null;
    tmp18Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
    const intl = tmp2(1113).intl;
    const obj = { guildName: category.categoryInfo.guild.name };
    stringResult = intl.formatToPlainString(tmp2(1113).t.GXs41w, obj);
    const obj5 = { style: tmp.keyboardItem };
    tmp6 = React4(tmp2(9377).TrophyIcon, obj5);
    tmp5 = null;
    tmp18Result = null;
  } else {
    tmp5 = null;
    tmp6 = null;
    tmp18Result = null;
    stringResult = null;
    if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM === type) {
      return null;
    }
  }
  const obj6 = {
    onPress() {
      return closure_1_0(closure_1_1);
    },
    accessibilityRole: "button",
    accessibilityLabel: combined,
    children: tmp21(View, obj7)
  };
  combined = stringResult;
  const PressableOpacity = tmp2(6811).PressableOpacity;
  if (flag) {
    const intl6 = tmp2(1113).intl;
    const _HermesInternal = HermesInternal;
    combined = "" + stringResult + ", " + intl6.string(tmp2(1113).t.y2b7CA);
  }
  obj7 = { style: items, children: items1 };
  items = [tmp.item, style];
  tmp21 = authStore;
  if (tmp18Result == null) {
    tmp18Result = tmp6;
  }
  if (tmp18Result == null) {
    const obj8 = { style: tmp.keyboardItem, source: tmp5 };
    tmp18Result = tmp18(tmp2(1188).Icon, obj8);
  }
  items1 = [tmp18Result, , ];
  if (locked) {
    const obj9 = { style: tmp.lockContainer, children: React4(LockIcon.LockIcon, obj10) };
    obj10 = { style: tmp.lock };
    locked = tmp18(tmp22, obj9);
  }
  items1[1] = locked;
  if (flag) {
    const obj11 = { style: tmp.newSoundsDot, children: React4(IndicatorDot.IndicatorDot, { size: "md" }) };
    flag = tmp18(tmp22, obj11);
  }
  items1[2] = flag;
  return React4(PressableOpacity, obj6);
}
function SoundboardCategoryScrollView(ref) {
  let obj3;
  ref = ref.ref;
  const merged = Object.assign(ref, Object.assign({ ref: 0 }));
  const obj = LegacyBaseButton;
  const nativeGesture = obj.useNativeGesture({ disallowInterruption: true });
  const obj2 = { gesture: nativeGesture, children: React4(React3, obj3) };
  obj3 = { ref, nestedScrollEnabled: true };
  const GestureDetector = LegacyBaseButton.GestureDetector;
  const merged1 = Object.assign(merged);
  return React4(GestureDetector, obj2);
}
({ ScrollView: closure_4, StyleSheet } = react_native);
const View = react_native.View;
({ CATEGORY_ICON_SIZE, EXPRESSION_FOOTER_HEIGHT } = Constants);
({ NODE_SIZE, NODE_MARGIN } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
const diff = NODE_SIZE - 5 - 4 - (NODE_SIZE - CATEGORY_ICON_SIZE) / 2 - 6;
const point = { shape: ClipView.CutoutShape.Circle, x: diff, y: diff, size: 12 };
let items = [point];
let createStyles = createStyles_mod;
let obj = { container: obj2, list: { flex: 1, height: EXPRESSION_FOOTER_HEIGHT }, item: { margin: NODE_MARGIN, height: NODE_SIZE, width: NODE_SIZE, borderRadius: NODE_SIZE / 2, alignItems: "center", justifyContent: "center" }, fadedItem: { opacity: 0.5 }, activeItem: obj3, guildItem: { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE, borderRadius: CATEGORY_ICON_SIZE / 2 }, keyboardItem: { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE }, lockContainer: size, newSoundsDot: { position: "absolute", right: 5, bottom: 5 }, lock: size1 };
obj2 = { borderTopWidth: StyleSheet.hairlineWidth, paddingHorizontal: 8, flexDirection: "row", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderTopColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
size = { width: 12, height: 12, position: "absolute", bottom: 0, end: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center" };
size1 = { width: 7.5, height: 7.5, tintColor: nativeDefault.colors.TEXT_DEFAULT };
let closure_12 = createStyles(obj);
const memoResult = react.memo(function SoundboardSoundPickerCategories(guildId) {
  let categories;
  let items4;
  let items5;
  let obj3;
  let style;
  guildId = guildId.guildId;
  const categoryIndex = guildId.categoryIndex;
  const newSoundCountsByGuildId = guildId.newSoundCountsByGuildId;
  const onPressCategory = guildId.onPressCategory;
  ({ categories, style } = guildId);
  const tmp = closure_12();
  let closure_4 = tmp;
  onPressCategory.useRef(null);
  const ref = onPressCategory.useRef(null);
  const ref2 = onPressCategory.useRef(null);
  items = [categoryIndex];
  const effect = onPressCategory.useEffect(() => {
    if (null != ref.current) {
      if (null != ref2.current) {
        if (null != ref.current) {
          const result = categoryIndex * EXPRESSION_FOOTER_HEIGHT;
          const tmp7 = result > tmp2.current || result < tmp.current;
          if (tmp7) {
            const current = tmp3.current;
            const obj = { offset: result };
            current.scrollToOffset(obj);
          }
        }
      }
    }
  }, items);
  const callback = onPressCategory.useCallback((nativeEvent) => {
    ref.current = 0;
    ref2.current = nativeEvent.nativeEvent.layout.width;
  }, []);
  const callback1 = onPressCategory.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    const contentOffset = nativeEvent.contentOffset;
    ref.current = contentOffset.x;
    ref2.current = contentOffset.x + nativeEvent.layoutMeasurement.width;
  }, []);
  let obj = guildId(newSoundCountsByGuildId[20]);
  const items1 = [ref2];
  const stateFromStores = obj.useStateFromStores(items1, () => {
    const obj = categoryIndex(newSoundCountsByGuildId[21]);
    return obj.canUseSoundboardEverywhere(ref2.getCurrentUser());
  });
  const items2 = [stateFromStores, guildId, onPressCategory, categoryIndex, , , ];
  ({ activeItem: arr3[4], fadedItem: arr3[5] } = tmp);
  items2[6] = newSoundCountsByGuildId;
  const items3 = [categoryIndex, newSoundCountsByGuildId];
  const callback2 = onPressCategory.useCallback((arg0) => {
    let index;
    let item;
    ({ item, index } = arg0);
    let result = !stateFromStores;
    if (result) {
      const obj = PremiumFeatureUpsellUtils;
      result = obj.isSoundboardSectionNitroLocked(guildId, item.categoryInfo);
    }
    const obj2 = { category: item, index, style: null, handlePressCategory: null, locked: null, hasNewSound: null };
    if (null != categoryIndex) {
      let fadedItem;
      if (index === categoryIndex) {
        fadedItem = closure_4.activeItem;
      }
      obj2.style = fadedItem;
      obj2.handlePressCategory = onPressCategory;
      obj2.locked = result;
      let tmp11 = item.categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD;
      if (tmp11) {
        let hasItem;
        const obj3 = newSoundCountsByGuildId;
        if (newSoundCountsByGuildId != null) {
          hasItem = obj3.has(item.categoryInfo.guild.id);
        }
        tmp11 = true === hasItem;
      }
      obj2.hasNewSound = tmp11;
      return tmp5(tmp6, obj2);
    }
    fadedItem = closure_4.fadedItem;
  }, items2);
  const memo = onPressCategory.useMemo(() => ({ categoryIndex, newSoundCountsByGuildId }), items3);
  let obj2 = { hostName: "soundboard-footer", children: closure_10(ref, obj3) };
  obj3 = { style: items4, children: items5 };
  items4 = [tmp.container, { paddingBottom: categoryIndex(newSoundCountsByGuildId[23])().bottom }, style];
  const Portal = guildId(newSoundCountsByGuildId[24]).Portal;
  items5 = [, ];
  const obj4 = { style: ref.absoluteFill };
  items5[0] = closure_9(categoryIndex(newSoundCountsByGuildId[25]), obj4);
  const obj5 = {
    ref,
    style: tmp.list,
    onLayout: callback,
    onScroll: callback1,
    data: categories,
    extraData: memo,
    keyboardShouldPersistTaps: "always",
    horizontal: true,
    keyExtractor(key) {
      return String(key.key);
    },
    renderItem: callback2,
    renderScrollComponent: SoundboardCategoryScrollView,
    showsHorizontalScrollIndicator: false
  };
  items5[1] = closure_9(guildId(newSoundCountsByGuildId[26]).FlashList, obj5);
  return closure_9(Portal, obj2);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerCategories.tsx");

export default memoResult;
