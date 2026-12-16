// Module ID: 13890
// Function ID: 13891
// Name: GiftingPostPurchaseBadgeSection
// Dependencies: [32, 19, 17, 8832, 21, 5188, 575, 13891, 1113, 2972, 10432, 5710, 2978, 13884, 5724, 8581, 2]
// Exports: default

// Module 13890 (GiftingPostPurchaseBadgeSection)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef2972 from "module_2972" /* 2972 */;
import _modDef2978 from "module_2978" /* 2978 */;
import AssetRegistryDefault from "AssetRegistry" /* 8581 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8832 */;
import GiftingPostPurchaseSection from "GiftingPostPurchaseSection" /* 13884 */;
import useGiftingPostPurchaseBadge from "useGiftingPostPurchaseBadge" /* 13891 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

const GiftingPostPurchaseSectionDefault = GiftingPostPurchaseSection;
let dependencyMap;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj9;
let size;
let tmp4;
const GiftingBadgeIconDefault = tmp4(10432);
function TierConnector(arg0) {
  let fill;
  let isHidden;
  let isIncoming;
  let items1;
  let obj;
  let obj3;
  ({ fill, isHidden, isIncoming } = arg0);
  const tmp = closure_10();
  if (isHidden) {
    obj = { style: tmp.connectorSpacer };
    const obj2 = { style: tmp.connectorSpacer };
  } else {
    const items = [tmp.connector, ];
    obj = { style: items, children: metroImportAll(metroRequire, obj3) };
    items[1] = isIncoming ? tmp.connectorIncoming : tmp.connectorOutgoing;
    obj3 = { style: items1 };
    items1 = [tmp.connectorFill, ];
    const obj4 = { width: `${100 * fill}%` };
    items1[1] = obj4;
  }
  return metroImportAll(metroRequire, obj);
}
function GiftingBadgeTier(tier) {
  let a11yLabel;
  let iconUrl;
  let incomingFill;
  let isFirst;
  let isLast;
  let items;
  let items1;
  let items3;
  let outgoingFill;
  let state;
  let tier2;
  let tierIconLocked;
  let tmp8Result;
  tier = tier.tier;
  ({ tier: tier2, state, iconUrl } = tier);
  ({ a11yLabel, incomingFill, outgoingFill, isFirst, isLast } = tier);
  const width = tier.width;
  const tmp = closure_10();
  const LOCKED = useGiftingPostPurchaseBadge.TierState.LOCKED;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { count: closure_7(tier2) };
  const QsbVMM = _modDef2972.QsbVMM;
  const formatToPlainStringResult = formatToPlainString(QsbVMM, obj);
  const obj2 = { style: items, accessible: true, accessibilityLabel: "" + a11yLabel + ", " + formatToPlainStringResult, children: items3 };
  items = [tmp.tier, { width }];
  const obj3 = { style: tmp.tierTrack, children: items1 };
  items1 = [metroImportAll(TierConnector, { fill: incomingFill, isHidden: isFirst, isIncoming: true }), , ];
  const items2 = [tmp.tierFrame, state === useGiftingPostPurchaseBadge.TierState.CURRENT && tmp.tierFrameCurrent, ];
  const obj4 = { style: items2, children: tmp8Result };
  const tmp12 = state === LOCKED && tmp.tierFrameLocked;
  items2[2] = tmp12;
  tmp8Result = null != iconUrl;
  state === useGiftingPostPurchaseBadge.TierState.CURRENT && tmp.tierFrameCurrent;
  const tmp9 = TierConnector;
  if (tmp8Result) {
    const obj5 = { icon: iconUrl, size: 42, style: tierIconLocked };
    tierIconLocked = undefined;
    const tmp4Result = GiftingBadgeIconDefault;
    if (state === LOCKED) {
      tierIconLocked = tmp.tierIconLocked;
    }
    tmp8Result = tmp8(tmp4Result, obj5);
  }
  items1[1] = metroImportAll(metroRequire, obj4);
  items1[2] = metroImportAll(tmp9, { fill: outgoingFill, isHidden: isLast, isIncoming: false });
  items3 = [React4(metroRequire, obj3), , ];
  let str = "text-default";
  const Text = tmp2(5710).Text;
  if (state === LOCKED) {
    str = "text-muted";
  }
  const obj6 = { variant: "body-xs/semibold", color: str, style: tmp.tierLabel, lineClamp: 1, children: tier2.name };
  items3[1] = metroImportAll(Text, obj6);
  let str2 = "text-subtle";
  const Text2 = tmp2(5710).Text;
  if (state === LOCKED) {
    str2 = "text-muted";
  }
  const obj7 = { variant: "body-xs/normal", color: str2, style: tmp.tierLabel, children: formatToPlainStringResult };
  items3[2] = metroImportAll(Text2, obj7);
  return React4(metroRequire, obj2);
}
function GiftingBadgeTierTrack(tiers) {
  let c3;
  let closure_2;
  let closure_4;
  let first;
  let intl;
  tiers = tiers.tiers;
  first = undefined;
  dependencyMap = undefined;
  react = undefined;
  let c6;
  let obj = react;
  let tmp = closure_10();
  const ref = react.useRef(null);
  [first, dependencyMap] = react.useState(0);
  const result = 90 * tiers.length;
  _slicedToArray = result;
  react = tmp6;
  let num = 90;
  if (!(first > 0 && result > first)) {
    num = 90;
    if (0 !== first) {
      num = first / tiers.length;
    }
  }
  const findIndexResult = tiers.findIndex((state) => state.state === ref(closure_2[7]).TierState.CURRENT);
  c6 = findIndexResult;
  const items = [tmp6, findIndexResult, first, result];
  const callback = obj.useCallback((nativeEvent) => {
    closure_2(nativeEvent.nativeEvent.layout.width);
  }, []);
  const effect = obj.useEffect(() => {
    let tmp = !closure_4;
    if (closure_4) {
      tmp = c6 < 0;
    }
    if (!tmp) {
      const current = ref.current;
      if (current != null) {
        const _Math = Math;
        const _Math2 = Math;
        const scrollTo = current.scrollTo;
        const obj = { x: Math.min(Math.max(90 * (c6 + 0.5) - first / 2, 0), c3 - first), animated: false };
        scrollTo(obj);
      }
    }
  }, items);
  const obj2 = {
    ref,
    horizontal: true,
    scrollEnabled: first > 0 && result > first,
    showsHorizontalScrollIndicator: false,
    contentContainerStyle: tmp.tiers,
    accessibilityLabel: intl.string(first(2978)["6iMo+4"]),
    onLayout: callback,
    children: tiers.map((tier) => {
      const obj = { tier, width: num };
      return metroImportAll(GiftingBadgeTier, obj, tier.tier.key);
    })
  };
  intl = ref(1113).intl;
  return closure_8(num, obj2);
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
let closure_7 = BadgeDirectoryStore.getSingleRequirementThreshold;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { tiers: obj2, tier: { alignItems: "center" }, tierTrack: obj3, connector: obj4, connectorIncoming: obj5, connectorOutgoing: obj6, connectorSpacer: { flex: 1 }, connectorFill: obj7, tierFrame: size, tierFrameCurrent: { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND }, tierFrameLocked: obj9, tierIconLocked: { opacity: 0.3 }, tierLabel: { textAlign: "center" }, footer: { padding: nativeDefault.space.PX_12 } };
obj2 = { flexGrow: 1, paddingVertical: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", alignSelf: "stretch", gap: nativeDefault.space.PX_4, marginBottom: nativeDefault.space.PX_4 };
obj4 = { flex: 1, height: 4, overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG };
obj5 = { borderTopRightRadius: nativeDefault.radii.round, borderBottomRightRadius: nativeDefault.radii.round };
obj6 = { borderTopLeftRadius: nativeDefault.radii.round, borderBottomLeftRadius: nativeDefault.radii.round };
obj7 = { height: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
size = { width: 60, height: 60, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
({ borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND });
obj9 = { backgroundColor: "transparent", borderWidth: 1.5, borderStyle: "dashed", borderColor: nativeDefault.colors.BORDER_STRONG };
({ padding: nativeDefault.space.PX_12 });
let closure_10 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseBadgeSection.tsx");

export default function GiftingPostPurchaseBadgeSection(isExpanded) {
  let Button;
  let badgeProgress;
  let intl;
  let items;
  let obj9;
  let onSendGift;
  let onToggle;
  isExpanded = isExpanded.isExpanded;
  ({ badgeProgress, onToggle, onSendGift } = isExpanded);
  const tmp = closure_10();
  const obj = useGiftingPostPurchaseBadge;
  const giftingPostPurchaseBadge = obj.useGiftingPostPurchaseBadge(badgeProgress);
  let tmp6Result = null;
  if (null != giftingPostPurchaseBadge) {
    const obj3 = { id: GiftingPostPurchaseSection.GiftingPostPurchaseSectionKey.BADGE, isExpanded, onToggle, title: null, subtitle: null, progress: null, children: items };
    ({ title: obj2.title, subtitle: obj2.subtitle, progressRing: obj2.progress } = giftingPostPurchaseBadge);
    const obj4 = { tiers: giftingPostPurchaseBadge.tiers };
    const tmp8 = GiftingPostPurchaseSectionDefault;
    items = [metroImportAll(GiftingBadgeTierTrack, obj4), ];
    let tmp9Result = null != isExpanded;
    const tmp6 = React4;
    if (tmp9Result) {
      const obj5 = { style: tmp.footer, children: metroImportAll(Button, obj9) };
      obj9 = { variant: "primary", size: "sm", grow: true, icon: AssetRegistryDefault, text: intl.string(_modDef2978.pDCIPB), onPress: onSendGift };
      Button = tmp2(5724).Button;
      intl = tmp2(1113).intl;
      tmp9Result = tmp9(metroRequire, obj5);
    }
    items[1] = tmp9Result;
    tmp6Result = tmp6(tmp8, obj3);
  }
  return tmp6Result;
};
