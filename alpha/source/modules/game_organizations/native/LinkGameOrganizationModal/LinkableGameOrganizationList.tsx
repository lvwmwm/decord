// Module ID: 21140
// Function ID: 21141
// Name: LinkableGameOrganizationList
// Dependencies: [19, 17, 21, 5398, 575, 1114, 2769, 21141, 5432, 7024, 5924, 12678, 5925, 6979, 21142, 2]
// Exports: default

// Module 21140 (LinkableGameOrganizationList)
import nativeDefault from "native" /* 575 */;
import react_native from "react-native" /* 5432 */;
import Text_Text from "Text/Text" /* 5925 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12678 */;
import getGameOrganizationNotLinkableReasonDefault from "getGameOrganizationNotLinkableReason" /* 21141 */;
import sortGameOrganizationsByLinkabilityDefault from "sortGameOrganizationsByLinkability" /* 21142 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
({ StyleSheet, View: closure_4 } = react_native2);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, disabledCard: { opacity: 0.5 }, cardContent: obj3, selectedCardContent: obj4, selectedCardTint: obj5, cardBorder: obj6, selectedCard: obj7, labels: { flex: 1 }, cards: obj8 };
obj2 = { padding: 0, borderTopStartRadius: nativeDefault.radii.lg, borderTopEndRadius: nativeDefault.radii.lg, borderBottomStartRadius: nativeDefault.radii.lg, borderBottomEndRadius: nativeDefault.radii.lg, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.lg };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj5 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj6 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj8 = { gap: nativeDefault.space.PX_12 };
let closure_7 = createStyles(obj);
let closure_8 = react.memo(function LinkableGameOrganizationCard(gameOrganization) {
  let Stack;
  let accessibilityRole;
  let accessibilityState;
  let closure_129_1;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let maxMembers;
  let memberCount;
  let obj5;
  let selected;
  gameOrganization = gameOrganization.gameOrganization;
  ({ selected, onSelect: closure_129_1 } = gameOrganization);
  const displayNoun = gameOrganization.displayNoun;
  const tmp = closure_7();
  const tmp4 = getGameOrganizationNotLinkableReasonDefault(gameOrganization);
  const obj = react_native;
  const radioA11yNative = obj.useRadioA11yNative({ selected, disabled: tmp5 });
  ({ memberCount, maxMembers } = gameOrganization);
  let tmp8 = null;
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  if (null != memberCount) {
    let StringResult;
    if (null == maxMembers) {
      const _String = String;
      StringResult = String(memberCount);
    } else {
      const intl = tmp6(1114).intl;
      const obj2 = { count: memberCount, max: maxMembers };
      StringResult = intl.formatToPlainString(tmp2(2769).VuENGl, obj2);
    }
    tmp8 = StringResult;
  }
  const items = [tmp8, ];
  let formatToPlainStringResult = null;
  if (null != tmp4) {
    const intl2 = tmp6(1114).intl;
    const obj3 = { displayNoun };
    formatToPlainStringResult = intl2.formatToPlainString(tmp4, obj3);
  }
  items[1] = formatToPlainStringResult;
  const found = items.filter((item) => null != item);
  const joined = found.join(" \u2022 ");
  let fn;
  const Card = tmp6(7024).Card;
  if (null == tmp4) {
    fn = () => closure_1_1(gameOrganization);
  }
  const obj4 = { onPress: fn, disabled: null != tmp4, border: "none", style: items1, accessible: true, accessibilityRole, accessibilityState, children: metroRequire(Stack, obj5) };
  items1 = [tmp.card, null != tmp4 && tmp.disabledCard];
  obj5 = { direction: "horizontal", spacing: nativeDefault.space.PX_16, align: "center", style: items2, children: items3 };
  Stack = tmp6(5924).Stack;
  items2 = [tmp.cardContent, selected && tmp.selectedCardContent];
  let tmp13Result = selected;
  if (tmp13Result) {
    const obj6 = { pointerEvents: "none", style: tmp.selectedCardTint };
    tmp13Result = tmp13(React3, obj6);
  }
  items3 = [tmp13Result, , , ];
  const obj7 = { iconUrl: gameOrganization.iconUrl, size: 48, borderRadius: nativeDefault.radii.md, fallback: "guild" };
  const tmp2Result = GameOrganizationIconDefault;
  items3[1] = hasOwnProperty(tmp2Result, obj7);
  const obj8 = { spacing: nativeDefault.space.PX_4, style: tmp.labels, children: items4 };
  const Stack2 = tmp6(5924).Stack;
  items4 = [, ];
  const obj9 = { variant: "body-md/semibold", color: "text-strong", children: gameOrganization.name };
  items4[0] = hasOwnProperty(Text_Text.Text, obj9);
  let tmp14Result = "" !== joined;
  if (tmp14Result) {
    const obj10 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: items5 };
    const Stack3 = tmp6(5924).Stack;
    let tmp13Result3 = null != tmp8;
    if (tmp13Result3) {
      const obj11 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE, accessible: false };
      const GroupIcon = tmp6(6979).GroupIcon;
      tmp13Result3 = tmp13(GroupIcon, obj11);
    }
    items5 = [tmp13Result3, ];
    const obj12 = { variant: "body-sm/medium", color: "text-subtle", children: joined };
    items5[1] = hasOwnProperty(Text_Text.Text, obj12);
    tmp14Result = tmp14(Stack3, obj10);
  }
  items4[1] = tmp14Result;
  items3[2] = metroRequire(Stack2, obj8);
  let tmp13Result4 = !tmp5;
  if (tmp13Result4) {
    const items6 = [tmp.cardBorder, ];
    const tmp21 = React3;
    if (selected) {
      selected = tmp.selectedCard;
    }
    const obj13 = { pointerEvents: "none", style: items6 };
    items6[1] = selected;
    tmp13Result4 = tmp13(tmp21, obj13);
  }
  items3[3] = tmp13Result4;
  return hasOwnProperty(Card, obj4);
});
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkGameOrganizationModal/LinkableGameOrganizationList.tsx");

export default function LinkableGameOrganizationList(gameOrganizations) {
  let displayNoun;
  let onSelect;
  gameOrganizations = gameOrganizations.gameOrganizations;
  ({ selectedGameOrganizationId: importDefault, onSelect: dependencyMap, displayNoun: react } = gameOrganizations);
  const items = [gameOrganizations];
  const tmp = closure_7();
  const memo = react.useMemo(() => sortGameOrganizationsByLinkabilityDefault(gameOrganizations), items);
  let obj = {
    accessibilityRole: "radiogroup",
    style: tmp.cards,
    children: memo.map((gameOrganization) => {
      const obj = { gameOrganization, selected: gameOrganization.id === importDefault, onSelect: dependencyMap, displayNoun: react };
      return hasOwnProperty(closure_8, obj, gameOrganization.id);
    })
  };
  return closure_5(closure_4, obj);
};
