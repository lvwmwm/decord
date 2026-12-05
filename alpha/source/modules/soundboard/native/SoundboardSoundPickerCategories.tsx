// Module ID: 18881
// Function ID: 18882
// Name: SoundboardSoundPickerCategories
// Dependencies: [19, 17, 1389, 1071, 21, 5218, 575, 6716, 6677, 1113, 11046, 5952, 18879, 9402, 6835, 1188, 6789, 8777, 6993, 504, 2178, 10022, 1633, 5808, 10614, 7596, 2]

// Module 18881 (SoundboardSoundPickerCategories)
import nativeDefault from "native" /* 575 */;
import GuildIconDefault from "GuildIcon" /* 6677 */;
import SoundboardTypes from "SoundboardTypes" /* 6716 */;
import LockIcon from "LockIcon" /* 6789 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6993 */;
import IndicatorDot from "IndicatorDot" /* 8777 */;
import PremiumFeatureUpsellUtils from "PremiumFeatureUpsellUtils" /* 10022 */;
import AssetRegistryDefault from "AssetRegistry" /* 11046 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 18879 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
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
let size2;
function SoundCategoryItem(style) {
  let category;
  let closure_129_0;
  let closure_129_1;
  let combined;
  let items;
  let items1;
  let locked;
  let name;
  let obj6;
  let obj9;
  let tmp16Result;
  let tmp19;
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
  const tmp = closure_11();
  const type = category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    const guild = category.categoryInfo.guild;
    name = guild.name;
    const obj2 = { guild, style: tmp.guildItem };
    tmp16Result = React4(GuildIconDefault, obj2);
    tmp5 = null;
    tmp6 = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl5 = tmp2(1113).intl;
    name = intl5.string(tmp2(1113).t.y3LQCG);
    tmp5 = AssetRegistryDefault;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl4 = tmp2(1113).intl;
    name = intl4.string(tmp2(1113).t["+cGVV6"]);
    const obj3 = { style: tmp.keyboardItem };
    tmp6 = React4(tmp2(5952).ClockIcon, obj3);
    tmp5 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl3 = tmp2(1113).intl;
    name = intl3.string(tmp2(1113).t.Rtvk9X);
    tmp5 = AssetRegistryDefault2;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH === type) {
    const intl2 = tmp2(1113).intl;
    name = intl2.string(tmp2(1113).t.sKt3xS);
    tmp5 = AssetRegistryDefault2;
    tmp6 = null;
    tmp16Result = null;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
    const intl = tmp2(1113).intl;
    const obj = { guildName: category.categoryInfo.guild.name };
    name = intl.formatToPlainString(tmp2(1113).t.GXs41w, obj);
    const obj4 = { style: tmp.keyboardItem };
    tmp6 = React4(tmp2(9402).TrophyIcon, obj4);
    tmp5 = null;
    tmp16Result = null;
  } else {
    tmp5 = null;
    tmp6 = null;
    tmp16Result = null;
    name = null;
    if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM === type) {
      return null;
    }
  }
  const obj5 = {
    onPress() {
      return closure_1_0(closure_1_1);
    },
    accessibilityRole: "button",
    accessibilityLabel: combined,
    children: tmp19(View, obj6)
  };
  combined = name;
  const PressableOpacity = tmp2(6835).PressableOpacity;
  if (flag) {
    const intl6 = tmp2(1113).intl;
    const _HermesInternal = HermesInternal;
    combined = "" + name + ", " + intl6.string(tmp2(1113).t.y2b7CA);
  }
  obj6 = { style: items, children: items1 };
  items = [tmp.item, style];
  tmp19 = authStore;
  if (tmp16Result == null) {
    tmp16Result = tmp6;
  }
  if (tmp16Result == null) {
    const obj7 = { style: tmp.keyboardItem, source: tmp5 };
    tmp16Result = tmp16(tmp2(1188).Icon, obj7);
  }
  items1 = [tmp16Result, , ];
  if (locked) {
    const obj8 = { style: tmp.lockContainer, children: React4(LockIcon.LockIcon, obj9) };
    obj9 = { style: tmp.lock };
    locked = tmp16(tmp20, obj8);
  }
  items1[1] = locked;
  if (flag) {
    const obj10 = { style: tmp.newSoundsDot, children: React4(IndicatorDot.IndicatorDot, {}) };
    flag = tmp16(tmp20, obj10);
  }
  items1[2] = flag;
  return React4(PressableOpacity, obj5);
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
let createStyles = createStyles_mod;
let obj = { container: obj2, list: { flex: 1, height: EXPRESSION_FOOTER_HEIGHT }, item: size, fadedItem: { opacity: 0.5 }, activeItem: obj3, guildItem: { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE, borderRadius: CATEGORY_ICON_SIZE / 2 }, keyboardItem: { height: CATEGORY_ICON_SIZE, width: CATEGORY_ICON_SIZE }, lockContainer: size1, newSoundsDot: { position: "absolute", right: 0, bottom: 0 }, lock: size2 };
obj2 = { borderTopWidth: StyleSheet.hairlineWidth, paddingHorizontal: 8, flexDirection: "row", alignItems: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderTopColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
size = { margin: NODE_MARGIN, height: NODE_SIZE, width: NODE_SIZE, borderRadius: NODE_SIZE / 2, alignItems: "center", justifyContent: "center" };
obj3 = { opacity: 1, backgroundColor: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE };
size1 = { width: 12, height: 12, position: "absolute", bottom: 0, end: 0, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, borderRadius: nativeDefault.radii.round, alignItems: "center", justifyContent: "center" };
size2 = { width: 7.5, height: 7.5, tintColor: nativeDefault.colors.TEXT_DEFAULT };
let closure_11 = createStyles(obj);
const memoResult = react.memo(function SoundboardSoundPickerCategories(guildId) {
  let categories;
  let items4;
  let items5;
  let obj3;
  let style;
  guildId = guildId.guildId;
  const categoryIndex = guildId.categoryIndex;
  const guildIdsWithNewSounds = guildId.guildIdsWithNewSounds;
  const onPressCategory = guildId.onPressCategory;
  ({ categories, style } = guildId);
  const tmp = closure_11();
  let closure_4 = tmp;
  onPressCategory.useRef(null);
  const ref = onPressCategory.useRef(null);
  const ref2 = onPressCategory.useRef(null);
  const items = [categoryIndex];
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
  let obj = guildId(guildIdsWithNewSounds[19]);
  const items1 = [ref2];
  const stateFromStores = obj.useStateFromStores(items1, () => {
    const obj = categoryIndex(guildIdsWithNewSounds[20]);
    return obj.canUseSoundboardEverywhere(ref2.getCurrentUser());
  });
  const items2 = [stateFromStores, guildId, onPressCategory, categoryIndex, , , ];
  ({ activeItem: arr3[4], fadedItem: arr3[5] } = tmp);
  items2[6] = guildIdsWithNewSounds;
  const items3 = [categoryIndex, guildIdsWithNewSounds];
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
        const obj3 = guildIdsWithNewSounds;
        if (guildIdsWithNewSounds != null) {
          hasItem = obj3.has(item.categoryInfo.guild.id);
        }
        tmp11 = true === hasItem;
      }
      obj2.hasNewSound = tmp11;
      return tmp5(tmp6, obj2);
    }
    fadedItem = closure_4.fadedItem;
  }, items2);
  const memo = onPressCategory.useMemo(() => ({ categoryIndex, guildIdsWithNewSounds }), items3);
  let obj2 = { hostName: "soundboard-footer", children: closure_10(ref, obj3) };
  obj3 = { style: items4, children: items5 };
  items4 = [tmp.container, { paddingBottom: categoryIndex(guildIdsWithNewSounds[22])().bottom }, style];
  const Portal = guildId(guildIdsWithNewSounds[23]).Portal;
  items5 = [, ];
  const obj4 = { style: ref.absoluteFill };
  items5[0] = closure_9(categoryIndex(guildIdsWithNewSounds[24]), obj4);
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
  items5[1] = closure_9(guildId(guildIdsWithNewSounds[25]).FlashList, obj5);
  return closure_9(Portal, obj2);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerCategories.tsx");

export default memoResult;
