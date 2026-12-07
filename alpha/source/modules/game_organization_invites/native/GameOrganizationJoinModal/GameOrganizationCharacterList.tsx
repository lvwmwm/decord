// Module ID: 12242
// Function ID: 12243
// Name: GameOrganizationCharacterList
// Dependencies: [19, 17, 21, 5186, 575, 5707, 6917, 5708, 5699, 5248, 1113, 2678, 6802, 12089, 6891, 2]
// Exports: default

// Module 12242 (GameOrganizationCharacterList)
import nativeDefault from "native" /* 575 */;
import _modDef2678 from "module_2678" /* 2678 */;
import react_native from "react-native" /* 5248 */;
import useToken from "useToken" /* 5699 */;
import Stack_Stack from "Stack/Stack" /* 5707 */;
import Text_Text from "Text/Text" /* 5708 */;
import CircleErrorIcon2 from "CircleErrorIcon" /* 6917 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12089 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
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
let obj9;
function CharacterSubLabel(text) {
  let items;
  text = text.text;
  const obj = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: items };
  const Stack = Stack_Stack.Stack;
  const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
  const CircleErrorIcon = CircleErrorIcon2.CircleErrorIcon;
  items = [hasOwnProperty(CircleErrorIcon, obj2), hasOwnProperty(Text_Text.Text, { variant: "body-sm/medium", color: "text-muted", children: text })];
  return metroRequire(Stack, obj);
}
({ StyleSheet, View: closure_4 } = react_native2);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, cardContent: obj3, disabledCard: obj4, selectedCardContent: obj5, selectedCardTint: obj6, cardBorder: obj7, selectedCard: obj8, labels: { flex: 1 }, cards: obj9, title: { alignSelf: "center" } };
obj2 = { padding: 0, borderTopStartRadius: nativeDefault.radii.lg, borderTopEndRadius: nativeDefault.radii.lg, borderBottomStartRadius: nativeDefault.radii.lg, borderBottomEndRadius: nativeDefault.radii.lg, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { paddingVertical: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.lg };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj6 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED };
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj8 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj9 = { gap: nativeDefault.space.PX_12 };
let closure_7 = createStyles(obj);
let closure_9 = react.memo(function CharacterCard(character) {
  let Stack;
  let accessibilityRole;
  let accessibilityState;
  let closure_129_1;
  let displayNoun;
  let items;
  let items1;
  let items2;
  let items3;
  let name;
  let obj5;
  let selected;
  let str3;
  character = character.character;
  ({ selected, onSelect: closure_129_1, displayNoun } = character);
  const tmp = closure_7();
  const eligible = character.eligible;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const obj2 = react_native;
  const radioA11yNative = obj2.useRadioA11yNative({ selected, disabled: tmp6 });
  let formatToPlainStringResult = null;
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  if (!eligible) {
    const intl = tmp2(1113).intl;
    const formatToPlainString = intl.formatToPlainString;
    const VNY3C1 = tmp4(2678).VNY3C1;
    if (displayNoun == null) {
      displayNoun = "other";
    }
    const obj3 = { displayNoun };
    formatToPlainStringResult = formatToPlainString(VNY3C1, obj3);
  }
  let fn;
  const Card = tmp2(6802).Card;
  if (eligible) {
    fn = () => closure_1_1(character.id);
  }
  const obj4 = { onPress: fn, disabled: !eligible, border: "none", style: items, accessible: true, accessibilityRole, accessibilityState, accessibilityLabel: name, children: metroRequire(Stack, obj5) };
  items = [tmp.card, ];
  let disabledCard = tmp6;
  if (!eligible) {
    disabledCard = tmp.disabledCard;
  }
  items[1] = disabledCard;
  if (null != formatToPlainStringResult) {
    const _HermesInternal = HermesInternal;
    name = "" + character.name + ", " + formatToPlainStringResult;
  } else {
    name = character.name;
  }
  obj5 = { direction: "horizontal", spacing: nativeDefault.space.PX_16, align: "center", style: items1, children: items2 };
  Stack = tmp2(5707).Stack;
  items1 = [tmp.cardContent, selected && tmp.selectedCardContent];
  let tmp9Result = selected;
  if (tmp9Result) {
    const obj6 = { pointerEvents: "none", style: tmp.selectedCardTint };
    tmp9Result = tmp9(React3, obj6);
  }
  items2 = [tmp9Result, , , ];
  const obj7 = { iconUrl: character.iconUrl, size: 48, borderRadius: nativeDefault.radii.md, fallback: "character", dimmed: !eligible };
  const tmp4Result = GameOrganizationIconDefault;
  items2[1] = hasOwnProperty(tmp4Result, obj7);
  const obj8 = { spacing: nativeDefault.space.PX_4, style: tmp.labels, children: items3 };
  const Stack2 = tmp2(5707).Stack;
  const obj9 = { variant: token, color: str3, children: character.name };
  str3 = "text-default";
  const Text = tmp2(5708).Text;
  if (!eligible) {
    str3 = "text-muted";
  }
  items3 = [hasOwnProperty(Text, obj9), ];
  let tmp9Result3 = null != formatToPlainStringResult;
  if (tmp9Result3) {
    const obj10 = { text: formatToPlainStringResult };
    tmp9Result3 = tmp9(CharacterSubLabel, obj10);
  }
  items3[1] = tmp9Result3;
  items2[2] = metroRequire(Stack2, obj8);
  let tmp9Result4 = !tmp6;
  if (eligible) {
    const items4 = [tmp.cardBorder, ];
    const tmp18 = React3;
    if (selected) {
      selected = tmp.selectedCard;
    }
    const obj11 = { pointerEvents: "none", style: items4 };
    items4[1] = selected;
    tmp9Result4 = tmp9(tmp18, obj11);
  }
  items2[3] = tmp9Result4;
  return hasOwnProperty(Card, obj4);
});
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationCharacterList.tsx");

export default function GameOrganizationCharacterList(characters) {
  let displayNoun;
  let formatToPlainString;
  let items1;
  let obj5;
  let onSelect;
  let prop;
  let str;
  characters = characters.characters;
  ({ selectedCharacterId: importDefault, onSelect: dependencyMap, displayNoun } = characters);
  const tmp = closure_7();
  let items = [characters];
  const memo = displayNoun.useMemo(() => {
    const items = [...characters];
    return items.sort((eligible, eligible2) => {
      const NumberResult = Number(eligible2.eligible);
      return NumberResult - Number(eligible.eligible);
    });
  }, items);
  let someResult = characters.some((eligible) => !eligible.eligible);
  let obj = { spacing: nativeDefault.space.PX_12, children: items1 };
  const Stack = characters(5707).Stack;
  const obj2 = { style: tmp.title, title: formatToPlainString(prop, { displayNoun: str }) };
  const TableRowGroupTitle = characters(6891).TableRowGroupTitle;
  const intl = characters(1113).intl;
  formatToPlainString = intl.formatToPlainString;
  str = displayNoun;
  prop = _modDef2678["Xm+emB"];
  const tmp3 = closure_6;
  if (displayNoun == null) {
    str = "other";
  }
  items1 = [closure_5(TableRowGroupTitle, obj2), , ];
  const obj3 = {
    accessibilityRole: "radiogroup",
    style: tmp.cards,
    children: memo.map((character) => {
      const obj = { character, selected: character.id === importDefault, onSelect: dependencyMap, displayNoun };
      return hasOwnProperty(closure_9, obj, character.id);
    })
  };
  items1[1] = closure_5(closure_4, obj3);
  if (someResult) {
    const Text = tmp4(5708).Text;
    const intl2 = tmp4(1113).intl;
    const formatToPlainString2 = intl2.formatToPlainString;
    const ybJIQJ = _modDef2678.ybJIQJ;
    if (displayNoun == null) {
      displayNoun = "other";
    }
    const obj4 = { variant: "body-md/normal", color: "text-muted", children: formatToPlainString2(ybJIQJ, obj5) };
    obj5 = { displayNoun };
    someResult = tmp7(Text, obj4);
  }
  items1[2] = someResult;
  return tmp3(Stack, obj);
};
