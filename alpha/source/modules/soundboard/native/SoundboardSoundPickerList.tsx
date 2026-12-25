// Module ID: 19291
// Function ID: 19292
// Name: SoundboardSoundPickerList
// Dependencies: [32, 19, 17, 1392, 19286, 21, 5398, 575, 6912, 1114, 11613, 504, 2183, 10293, 11571, 19292, 5946, 5412, 12, 7161, 1662, 1715, 6873, 1189, 19300, 11667, 6143, 9647, 11570, 7608, 5925, 7038, 2]
// Exports: scrollToSoundboardCategory

// Module 19291 (SoundboardSoundPickerList)
import _mod12 from "module_12" /* 12 */;
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import Text_Text from "Text/Text" /* 5925 */;
import ClockIcon from "ClockIcon" /* 6143 */;
import GuildIcon from "GuildIcon" /* 6873 */;
import SoundboardTypes from "SoundboardTypes" /* 6912 */;
import Badge_Badge from "Badge/Badge" /* 7038 */;
import TrophyIcon from "TrophyIcon" /* 9647 */;
import PremiumFeatureUpsellUtils from "PremiumFeatureUpsellUtils" /* 10293 */;
import PremiumUpsellSectionDivider from "PremiumUpsellSectionDivider" /* 11570 */;
import PremiumUpsellGradientBackground from "PremiumUpsellGradientBackground" /* 11571 */;
import chunkDefault from "chunk" /* 11613 */;
import AssetRegistryDefault from "AssetRegistry" /* 11667 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 19300 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import SoundboardStyleConstants from "SoundboardStyleConstants" /* 19286 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const GuildIconDefault = GuildIcon;
const PremiumUpsellSectionDividerDefault = PremiumUpsellSectionDivider;
let _require, map, set;

let SOUND_BUTTON_HEIGHT;
let SOUND_ROW_HORIZONTAL_PADDING;
let SOUND_ROW_SPACING;
let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
function getSectionLabel(memo1) {
  const type = memo1.category.categoryInfo.type;
  if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
    return memo1.category.categoryInfo.guild.name;
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
    const intl4 = tmp(1114).intl;
    return intl4.string(intl5.t.Rtvk9X);
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
    const intl3 = tmp(1114).intl;
    return intl3.string(intl5.t.y3LQCG);
  } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
    const intl2 = tmp(1114).intl;
    return intl2.string(intl5.t["+cGVV6"]);
  } else {
    if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH !== type) {
      if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM !== type) {
        if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
          const intl = tmp(1114).intl;
          const obj = { guildName: memo1.category.categoryInfo.guild.name };
          return intl.formatToPlainString(intl5.t.GXs41w, obj);
        }
      }
    }
    return null;
  }
}
function SoundPickerButtonRow(section) {
  let isSectionLocked;
  let items1;
  let newSheenStartTime;
  let onPress;
  section = section.section;
  const channel = section.channel;
  ({ isNewSound: dependencyMap, newSheenStartTime: _slicedToArray, onPressSound: react } = section);
  let c6;
  const row = section.row;
  const tmp = closure_11();
  let soundButtonNotFirst = tmp;
  let obj = section(504);
  const items = [c6];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = channel(dependencyMap[12]);
    return obj.canUseSoundboardEverywhere(isSectionLocked.getCurrentUser());
  });
  if (null == section) {
    return null;
  } else {
    let result = !stateFromStores;
    if (result) {
      const tmp2Result = section(10293);
      result = tmp2Result.isSoundboardSectionNitroLocked(channel.guild_id, section.category.categoryInfo);
    }
    c6 = result;
    let tmp7 = soundButtonNotFirst;
    const obj2 = { style: tmp.row, children: items1 };
    const tmp6 = closure_9;
    if (result) {
      result = closure_8(tmp2(11571).PremiumUpsellGradientBackground, {});
    }
    items1 = [result, ];
    const arr3 = section.soundsByRow[row];
    items1[1] = arr3.map(function(type, index) {
      let tmp13;
      type = type.type;
      if (SoundboardTypes.SoundboardSoundItemType.SOUND === type) {
        const sound = type.sound;
        const obj = { sound, channel, style: soundButtonNotFirst, isSectionLocked, isNew: true === tmp13, newSheenStartTime: _slicedToArray, onPress: react };
        soundButtonNotFirst = null;
        const SoundButton = tmp(19292).SoundButton;
        const tmp7 = metroImportAll;
        if (index > 0) {
          soundButtonNotFirst = soundButtonNotFirst.soundButtonNotFirst;
        }
        tmp13 = undefined;
        if (dependencyMap != null) {
          tmp13 = dependencyMap(sound);
        }
        const _HermesInternal = HermesInternal;
        return tmp7(SoundButton, obj, "" + section.category.key + "-" + sound.soundId);
      } else if (SoundboardTypes.SoundboardSoundItemType.ADD_SOUND === type) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("ADD_SOUND Not implemented");
        throw error;
      }
    });
    return tmp6(tmp7, obj2);
  }
}
let View = react_native.View;
({ SOUND_ROW_HORIZONTAL_PADDING, SOUNDS_PER_ROW: metroImportDefault, SOUND_BUTTON_HEIGHT, SOUND_ROW_SPACING } = SoundboardStyleConstants);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let sum = SOUND_BUTTON_HEIGHT + 8;
let c10 = sum;
let createStyles = createStyles_mod;
let obj = { row: { height: sum, display: "flex", flexDirection: "row", paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING }, sectionHeader: obj2, sectionLabel: { flexShrink: 1 }, newBadge: obj3, sectionIcon: { height: 16, width: 16, borderRadius: 8, marginRight: 4 }, soundButtonNotFirst: { marginLeft: SOUND_ROW_SPACING } };
obj2 = { flex: 1, display: "flex", flexDirection: "row", alignItems: "center", paddingTop: 16, paddingBottom: 8, backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND, paddingHorizontal: SOUND_ROW_HORIZONTAL_PADDING };
createStyles = createStyles.createStyles;
obj3 = { marginStart: nativeDefault.space.PX_8 };
let closure_11 = createStyles(obj);
let closure_14 = { code: "(function SoundboardSoundPickerListTsx1(){let[animatedSnapPoints,animatedPosition]=this.__closure;const snapPoints=animatedSnapPoints.get();const expandedPosition=snapPoints[snapPoints.length-1];return expandedPosition==null||expandedPosition<0?Number.MAX_SAFE_INTEGER:Math.max(0,Math.round(animatedPosition.get()-expandedPosition));})" };
let closure_15 = { code: "(function SoundboardSoundPickerListTsx2(offscreenHeight,previous){let[scheduleOnRN,handleOffscreenHeightChange]=this.__closure;if(offscreenHeight!==previous){scheduleOnRN(handleOffscreenHeightChange,offscreenHeight);}})" };
const memoResult = react.memo(function SoundboardSoundPickerListComponent(channel) {
  let animatedPosition;
  let animatedSnapPoints;
  let categories;
  let closure_19;
  let closure_9;
  let first;
  let isNewSound;
  let listRef;
  let onPressSound;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  channel = channel.channel;
  let num = channel.insetBottom;
  if (num === undefined) {
    num = 0;
  }
  ({ scrollPosition: dependencyMap, onScroll: _slicedToArray, setCategoryIndex: react, shouldShowPremiumUpsell: View, categories } = channel);
  const newSoundCountsByGuildId = channel.newSoundCountsByGuildId;
  const showNewSoundBadges = channel.showNewSoundBadges;
  ({ onGuildSoundsSeen: closure_9, onPressSound } = channel);
  let sectionHeader;
  isNewSound = undefined;
  let closure_17;
  let memo2;
  closure_19 = undefined;
  let ref;
  let ref2;
  first = undefined;
  let first1;
  let closure_24;
  let ref3;
  let ref4;
  let ref5;
  let memo3;
  let ref6;
  let closure_30;
  let closure_31;
  let closure_32;
  let closure_35;
  let closure_36;
  function getSectionPosition(section) {
    const diff = section - 1;
    let result = !closure_32 && null != memo1[diff];
    if (result) {
      const obj = PremiumFeatureUpsellUtils;
      result = obj.isSoundboardSectionNitroLocked(channel.guild_id, memo1[diff].category.categoryInfo);
    }
    let result1 = !tmp2 && null != memo1[section];
    if (result1) {
      const obj2 = PremiumFeatureUpsellUtils;
      result1 = obj2.isSoundboardSectionNitroLocked(channel.guild_id, memo1[section].category.categoryInfo);
    }
    sum = section + 1;
    let result2 = !tmp2 && null != memo1[sum];
    if (result2) {
      const obj3 = PremiumFeatureUpsellUtils;
      result2 = obj3.isSoundboardSectionNitroLocked(channel.guild_id, memo1[sum].category.categoryInfo);
    }
    if (!result1) {
      if (result2) {
        let START;
        if (!result) {
          START = PremiumUpsellSectionDivider.PremiumUpsellSectionDividerPosition.START;
        }
        return START;
      }
    }
    let END = null;
    if (result1) {
      END = null;
      if (!result2) {
        END = PremiumUpsellSectionDivider.PremiumUpsellSectionDividerPosition.END;
      }
    }
    START = END;
  }
  function forEachSectionInView(offsetY, fn) {
    offsetY = offsetY.offsetY;
    const diff = offsetY.listHeight - ref6.current - num;
    if (diff > 0) {
      if (0 < memo1.length) {
        let num4 = 0;
        let num5 = 0;
        if (0 < offsetY + diff) {
          while (true) {
            let arr = memo1;
            let tmp2 = memo1[num4];
            if (null == tmp2) {
              num = 0;
            } else {
              num = 42;
            }
            let num2 = 0;
            let tmp7 = memo[num4];
            if (null != arr[num4]) {
              num2 = c10;
            }
            let result = tmp7 * num2;
            let num3 = 0;
            if (null != getSectionPosition(num4)) {
              num3 = PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_HEIGHT + PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_MARGIN;
            }
            c10 = num5 + num + result + num3;
            if (c10 > offsetY) {
              let tmp13 = fn(num4);
            }
            let sum1 = num4 + 1;
            if (sum1 >= arr.length) {
              break;
            } else {
              num4 = sum1;
              num5 = c10;
              if (c10 >= offsetY + diff) {
                break;
              }
            }
          }
        }
      }
    }
  }
  ({ listRef, isNewSound } = channel);
  sectionHeader = sectionHeader();
  let tmp = channel;
  let tmp2 = dependencyMap;
  let obj = channel(5946);
  const fontScale = obj.useFontScale();
  let obj2 = react;
  let items = [categories];
  const memo = react.useMemo(() => {
    function calculateRowsPerSection(categories, arg1) {
      const items = [];
      const iter = categories[Symbol.iterator]();
      while (iter !== undefined) {
        let _Math = Math;
        let arr = items.push(Math.ceil(iter.next().items.length / arg1));
        continue;
      }
      return items;
    }
    return calculateRowsPerSection(categories, metroImportDefault);
  }, items);
  const items1 = [categories, fontScale];
  const memo1 = react.useMemo(() => {
    function getFastListSectionsFromCategories(categories, arg1, fontScale) {
      const items = [];
      const iter = categories[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let arr2 = num(closure_1_2[10])(nextResult.items, arg1);
        let obj = { category: nextResult, height: arr2.length * onPressSound + (18 * fontScale + 8), soundsByRow: arr2 };
        let arr = items.push(obj);
        continue;
      }
      return items;
    }
    return getFastListSectionsFromCategories(categories, metroImportDefault, fontScale);
  }, items1);
  const items2 = [memo1];
  closure_15 = react.useMemo(() => memo1.map((height) => height.height), items2);
  let tmp6;
  if (showNewSoundBadges) {
    tmp6 = isNewSound;
  }
  isNewSound = tmp6;
  let tmp7 = null != tmp6 && !obj2.useContext(tmp(5412).AccessibilityPreferencesContext).reducedMotion.enabled;
  closure_17 = tmp7;
  const items3 = [memo1, tmp6];
  memo2 = obj2.useMemo(() => {
    set = new Set();
    if (null == isNewSound) {
      return set;
    } else {
      let tmp = memo1;
      for (const item10014 of memo1) {
        let soundsByRow = item10014.soundsByRow;
        let tmp3 = item10014;
        if (soundsByRow.some((arr) => arr.some((type) => {
          const tmp = type.type === channel(closure_2_2[8]).SoundboardSoundItemType.SOUND && closure_1_16(type.sound);
          return tmp;
        }))) {
          let addResult = set.add(tmp3.category.key);
        }
        continue;
      }
      return set;
    }
  }, items3);
  const useState = obj2.useState;
  map = new Map();
  let tmp10 = _slicedToArray;
  [first, closure_19] = useState(map);
  const useRef = obj2.useRef;
  set = new Set();
  ref = useRef(set);
  ref2 = obj2.useRef([]);
  const effect = obj2.useEffect(() => () => {
    const current = ref.current;
    return current.forEach(clearTimeout);
  }, []);
  let tmp15;
  if (tmp7) {
    tmp15 = first;
  }
  first = tmp15;
  const items4 = [memo1, channel, tmp6, tmp15, onPressSound];
  const callback = obj2.useCallback((arg0, row) => {
    let value;
    const obj = { row, section: memo1[arg0], channel, isNewSound, newSheenStartTime: value, onPressSound };
    value = undefined;
    const tmp = metroImportAll;
    const tmp2 = SoundPickerButtonRow;
    const tmp4 = first;
    if (first != null) {
      let key;
      const get = tmp4.get;
      if (tmp3[arg0] != null) {
        key = tmp6.category.key;
      }
      value = get(key);
    }
    return tmp(tmp2, obj);
  }, items4);
  const tmp10Result = tmp10(obj2.useState(null), 2);
  first1 = tmp10Result[0];
  closure_24 = tmp10Result[1];
  ref3 = obj2.useRef(0);
  ref4 = obj2.useRef(null);
  const useRef2 = obj2.useRef;
  const set1 = new Set();
  ref5 = useRef2(set1);
  memo3 = obj2.useMemo(() => {
    const obj = _mod12;
    return obj.debounce(closure_24, 100);
  }, []);
  const items5 = [memo3];
  const effect1 = obj2.useEffect(() => () => memo3.cancel(), items5);
  const tmpResult = tmp(7161);
  const bottomSheetInternal = tmpResult.useBottomSheetInternal();
  ({ animatedPosition, animatedSnapPoints } = bottomSheetInternal);
  ref6 = obj2.useRef(Number.MAX_SAFE_INTEGER);
  const items6 = [memo3];
  const callback1 = obj2.useCallback((current) => {
    ref6.current = current;
    if (null != ref4.current) {
      const obj = { offsetY: ref3.current, listHeight: tmp.current };
      memo3(obj);
    }
  }, items6);
  const items7 = [memo1, animatedSnapPoints, animatedPosition];
  let c0;
  let c1;
  [tmp25, tmp26, tmp27] = items7;
  const tmpResult5 = tmp(1662);
  class SoundboardSoundPickerListTsx1 {
    constructor() {
      const value = _undefined.get();
      if (null != value[value.length - 1]) {
        let MAX_SAFE_INTEGER;
        if (value[value.length - 1] >= 0) {
          const _Math = Math;
          const _Math2 = Math;
          MAX_SAFE_INTEGER = Math.max(0, Math.round(_undefined2.get() - tmp));
        }
        return MAX_SAFE_INTEGER;
      }
      MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    }
  }
  const items8 = [tmp26, tmp27];
  SoundboardSoundPickerListTsx1.__closure = items8;
  SoundboardSoundPickerListTsx1.__workletHash = 14729688142634;
  SoundboardSoundPickerListTsx1.__initData = tmp25;
  const items9 = [closure_15, , ];
  const useAnimatedReaction = tmpResult5.useAnimatedReaction;
  items9[1] = tmp(1715).scheduleOnRN;
  items9[2] = callback1;
  c0 = undefined;
  c1 = undefined;
  [tmp28, tmp29, tmp30] = items9;
  class SoundboardSoundPickerListTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items10 = [tmp29, tmp30];
  SoundboardSoundPickerListTsx2.__closure = items10;
  SoundboardSoundPickerListTsx2.__workletHash = 13961628102583;
  SoundboardSoundPickerListTsx2.__initData = tmp28;
  function getSectionHeaderSize(arg0) {
    let num2;
    if (null == memo1[arg0]) {
      num2 = 0;
    } else {
      num2 = 42;
    }
    return num2;
  }
  function getRowHeight(arg0) {
    num = 0;
    if (null != memo1[arg0]) {
      num = c10;
    }
    return num;
  }
  function getSectionFooterSize(section) {
    num = 0;
    if (null != getSectionPosition(section)) {
      num = PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_HEIGHT + PremiumUpsellSectionDivider.PREMIUM_UPSELL_SECTION_DIVIDER_MARGIN;
    }
    return num;
  }
  const animatedReaction = useAnimatedReaction(SoundboardSoundPickerListTsx1, SoundboardSoundPickerListTsx2);
  const tmpResult6 = tmp(12);
  closure_30 = tmpResult6.debounce((arg0) => {
    const rounded = Math.round(arg0);
    num = 0;
    if (0 < closure_15.length) {
      first = closure_15[0];
      let num3 = 0;
      let num4 = 0;
      num = 0;
      if (rounded >= first) {
        sum = num4 + 1;
        const sum1 = num3 + 1;
        num = sum;
        while (sum1 < closure_15.length) {
          first = first + closure_15[sum1];
          num3 = sum1;
          num4 = sum;
          num = sum;
          if (rounded < first) {
            break;
          }
        }
      }
    }
    react(num);
  });
  const tmpResult7 = tmp(12);
  closure_31 = tmpResult7.debounce((arg0, arg1) => {
    const result = -arg1 / 2;
    const rounded = Math.round(arg0);
    let arr = closure_15;
    num = 0;
    if (0 < closure_15.length) {
      sum = result + tmp3[0];
      let num3 = 0;
      let num4 = 0;
      arr = tmp3;
      num = 0;
      if (rounded >= sum) {
        const sum1 = num4 + 1;
        const sum2 = num3 + 1;
        arr = closure_15;
        num = sum1;
        while (sum2 < closure_15.length) {
          sum = sum + tmp7[sum2];
          num3 = sum2;
          num4 = sum1;
          arr = tmp7;
          num = sum1;
          if (rounded < sum) {
            break;
          }
        }
      }
    }
    View = View.set;
    const bound = Math.min(num, arr.length - 1);
    let result1 = !closure_32 && null != memo1[bound];
    if (result1) {
      const obj = PremiumFeatureUpsellUtils;
      result1 = obj.isSoundboardSectionNitroLocked(channel.guild_id, memo1[bound].category.categoryInfo);
    }
    const result2 = View(result1);
  });
  const items11 = [categories];
  const tmpResult8 = tmp(504);
  closure_32 = tmpResult8.useStateFromStores(items11, () => {
    const obj = num(dependencyMap[12]);
    return obj.canUseSoundboardEverywhere(categories.getCurrentUser());
  });
  closure_35 = obj2.useEffectEvent((offsetY) => {
    forEachSectionInView(offsetY, (arg0) => {
      const categoryInfo = memo1[arg0].category.categoryInfo;
      const hasItem = categoryInfo.type === channel(dependencyMap[8]).SoundboardSoundGridSectionType.GUILD && set.has(categoryInfo.guild.id);
      if (hasItem) {
        const current = ref.current;
        current.add(categoryInfo.guild.id);
        closure_1_9(categoryInfo.guild.id);
      }
    });
  });
  closure_36 = obj2.useEffectEvent((offsetY) => {
    let tmp = closure_17;
    if (tmp) {
      let items = [];
      forEachSectionInView(offsetY, (arg0) => {
        let hasItem = memo2.has(key);
        if (hasItem) {
          const current = ref.current;
          hasItem = !current.has(key);
        }
        if (hasItem) {
          items.push(memo1[arg0].category.key);
        }
      });
      if (items.length > 0) {
        const _Date = Date;
        let closure_1 = Date.now();
        const item = items.forEach((item) => {
          const current = ref.current;
          return current.add(item);
        });
        closure_19((arg0) => {
          items = [
            ...arg0,
            ...items.map((item) => {
              items = [item, closure_1_1];
              return items;
            })
          ];
          map = new Map(items);
          return map;
        });
        let current = ref2.current;
        const _setTimeout = setTimeout;
        current.push(setTimeout(() => {
          const tmp = closure_2_19((arg0) => {
            items = [...arg0];
            map = new Map(items.filter((item) => {
              let tmp;
              [tmp] = item;
              return !closure_1_0.includes(tmp);
            }));
            return map;
          });
        }, channel(dependencyMap[15]).NEW_SOUND_SHEEN_TOTAL_MS));
      }
    }
  });
  const items12 = [first1, newSoundCountsByGuildId, memo1];
  const effect2 = obj2.useEffect(() => {
    let closure_0;
    if (null != first1) {
      if (0 !== newSoundCountsByGuildId.size) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => closure_1_35(first1), 400);
        return () => clearTimeout(closure_0);
      }
    }
  }, items12);
  const items13 = [first1, memo2, memo1];
  const effect3 = obj2.useEffect(() => {
    let closure_0;
    if (null != first1) {
      if (0 !== memo2.size) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => closure_1_36(first1), 100);
        return () => clearTimeout(closure_0);
      }
    }
  }, items13);
  let obj3 = {
    onLayout(nativeEvent) {
      closure_31(0, nativeEvent.nativeEvent.layout.height);
      ref4.current = nativeEvent.nativeEvent.layout.height;
      let tmp2 = ref5.current.size < newSoundCountsByGuildId.size;
      const current = ref3.current;
      const height = nativeEvent.nativeEvent.layout.height;
      if (!tmp2) {
        tmp2 = closure_17 && ref.current.size < memo2.size;
        const tmp3 = closure_17 && ref.current.size < memo2.size;
      }
      if (tmp2) {
        const obj = { offsetY: current, listHeight: height };
        memo3(obj);
      }
    },
    sections: memo,
    sectionSize: getSectionHeaderSize,
    itemSize: getRowHeight,
    sectionFooterSize: getSectionFooterSize,
    ref: listRef,
    renderItem: callback,
    renderSection: function renderSectionHeader(arg0) {
      let Badge;
      let intl;
      let items;
      let obj10;
      let obj11;
      let obj12;
      let tmp12Result;
      let result = !closure_32 && null != tmp[arg0];
      if (result) {
        const obj = PremiumFeatureUpsellUtils;
        result = obj.isSoundboardSectionNitroLocked(channel.guild_id, tmp[arg0].category.categoryInfo);
      }
      const categoryInfo = tmp2.category.categoryInfo;
      num = 0;
      if (showNewSoundBadges) {
        num = 0;
        if (categoryInfo.type === SoundboardTypes.SoundboardSoundGridSectionType.GUILD) {
          let num2 = newSoundCountsByGuildId.get(categoryInfo.guild.id);
          if (num2 == null) {
            num2 = 0;
          }
          num = num2;
        }
      }
      const obj2 = { style: sectionHeader.sectionHeader, children: items };
      const tmp14 = React4;
      if (result) {
        result = tmp12(PremiumUpsellGradientBackground.PremiumUpsellGradientBackground, {});
      }
      items = [result, , , ];
      const type = tmp2.category.categoryInfo.type;
      if (SoundboardTypes.SoundboardSoundGridSectionType.GUILD === type) {
        const obj3 = { size: GuildIcon.GuildIconSizes.XXSMALL_12, guild: memo1[arg0].category.categoryInfo.guild, style: sectionHeader.sectionIcon };
        const tmp31 = GuildIconDefault;
        tmp12Result = tmp12(tmp31, obj3);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.DEFAULTS === type) {
        const obj4 = { source: AssetRegistryDefault2, style: sectionHeader.sectionIcon };
        const Icon2 = native.Icon;
        tmp12Result = tmp12(Icon2, obj4);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.FAVORITES === type) {
        const obj5 = { source: AssetRegistryDefault, style: sectionHeader.sectionIcon };
        const Icon = native.Icon;
        tmp12Result = tmp12(Icon, obj5);
      } else if (SoundboardTypes.SoundboardSoundGridSectionType.FREQUENTLY_USED === type) {
        const obj6 = { style: sectionHeader.sectionIcon };
        tmp12Result = tmp12(ClockIcon.ClockIcon, obj6);
      } else {
        tmp12Result = null;
        if (SoundboardTypes.SoundboardSoundGridSectionType.SEARCH !== type) {
          tmp12Result = null;
          if (SoundboardTypes.SoundboardSoundGridSectionType.NITRO_PREMIUM !== type) {
            if (SoundboardTypes.SoundboardSoundGridSectionType.TOP_SOUNDS === type) {
              const obj7 = { style: sectionHeader.sectionIcon };
              tmp12Result = tmp12(TrophyIcon.TrophyIcon, obj7);
            }
          }
        }
      }
      items[1] = tmp12Result;
      const obj8 = { accessibilityRole: "header", lineClamp: 1, variant: "heading-xs/semibold", style: sectionHeader.sectionLabel, children: getSectionLabel(memo1[arg0]) };
      const Text = Text_Text.Text;
      items[2] = metroImportAll(Text, obj8);
      let tmp12Result2 = num > 0;
      if (tmp12Result2) {
        const obj9 = { style: sectionHeader.newBadge, children: metroImportAll(Badge, obj10) };
        obj10 = { type: obj11, variant: "primary" };
        obj11 = { text: intl.formatToPlainString(intl5.t.uL4ClK, obj12) };
        Badge = Badge_Badge.Badge;
        intl = intl5.intl;
        obj12 = { count: num };
        tmp12Result2 = tmp12(tmp13, obj9);
      }
      items[3] = tmp12Result2;
      const obj13 = { children: tmp14(View, obj2) };
      return metroImportAll(View, obj13, memo1[arg0].category.key);
    },
    renderSectionFooter(section) {
      const tmp = getSectionPosition(section);
      let tmp2 = null;
      if (null != tmp) {
        const obj = { position: tmp };
        tmp2 = metroImportAll(PremiumUpsellSectionDividerDefault, obj);
      }
      return tmp2;
    },
    insetEnd: num,
    onScroll: function handleScroll(nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const y = nativeEvent.contentOffset.y;
      ref3.current = y;
      let tmp = ref5.current.size < newSoundCountsByGuildId.size;
      const height = nativeEvent.layoutMeasurement.height;
      if (!tmp) {
        tmp = closure_17 && ref.current.size < memo2.size;
        const tmp2 = closure_17 && ref.current.size < memo2.size;
      }
      if (tmp) {
        const obj = { offsetY: y, listHeight: height };
        memo3(obj);
      }
      closure_30(y);
      closure_31(y, nativeEvent.layoutMeasurement.height);
      if (nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y < nativeEvent.contentSize.height - 20) {
        const obj2 = dependencyMap;
        if (null != dependencyMap) {
          const result = obj2.set(y);
        }
        if (_slicedToArray != null) {
          _slicedToArray(nativeEvent);
        }
      }
    },
    keyboardShouldPersistTaps: "handled",
    optimizeListItemRender: true,
    inActionSheet: true
  };
  return showNewSoundBadges(num(7608), obj3);
});
let result = size.fileFinishedImporting("modules/soundboard/native/SoundboardSoundPickerList.tsx");

export function scrollToSoundboardCategory(current, categories, section, sum1, isNewSound) {
  _require = isNewSound;
  let num = -1;
  if (null != isNewSound) {
    let tmp = categories;
    num = -1;
    if (categories.categoryInfo.type === require("SoundboardTypes").SoundboardSoundGridSectionType.GUILD) {
      const obj = chunkDefault(categories.items, closure_7);
      num = obj.findIndex((arr) => arr.some((type) => {
        const tmp = type.type === closure_0(dependencyMap[8]).SoundboardSoundItemType.SOUND && closure_1_0(type.sound);
        return tmp;
      }));
    }
  }
  if (num >= 2) {
    const scrollPosition = current.computeScrollPosition(section);
    const scrollPosition1 = current.computeScrollPosition(section, num);
    if (null != scrollPosition) {
      if (null != scrollPosition1) {
        if (scrollPosition1.scrollPosition + scrollPosition1.size - scrollPosition.scrollPosition > current.containerSize - sum1) {
          const obj2 = { section, item: num, orientation: "top", paddingStart: 1.5 * closure_10 };
          current.scrollToLocation(obj2);
        }
      }
    }
  }
  const obj3 = { section, item: 0 };
  current.scrollToLocation(obj3);
}
export const SoundboardSoundPickerList = memoResult;
