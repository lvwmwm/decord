// Module ID: 13331
// Function ID: 13332
// Name: GameMentionSearchBar
// Dependencies: [19, 17, 21, 5204, 575, 13316, 7878, 5725, 1113, 8206, 2]

// Module 13331 (GameMentionSearchBar)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5725 */;
import GameControllerIcon from "GameControllerIcon" /* 7878 */;
import _mod8206 from "module_8206" /* 8206 */;
import useGameMentionSearchBarHeight from "useGameMentionSearchBarHeight" /* 13316 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let obj2;
let obj3;
let obj4;
let obj5;
const View = react_native.View;
({ jsx: c3, jsxs: closure_4 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, headerRow: obj3, icon: { marginRight: 12 }, description: obj4, divider: obj5 };
obj2 = { backgroundColor: nativeDefault.colors.MOBILE_FLOATING_ACCESSORY_BACKGROUND };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_HEADER_PADDING_VERTICAL };
obj4 = { paddingHorizontal: 16, paddingBottom: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_DESCRIPTION_PADDING_BOTTOM };
obj5 = { marginLeft: 0, backgroundColor: nativeDefault.colors.MOBILE_COMMAND_BAR_DIVIDER };
let closure_5 = createStyles(obj);
const memoResult = react.memo(function GameMentionSearchBar(error) {
  let items;
  let items2;
  let str;
  let string;
  let t;
  error = error.error;
  const tmp = closure_5();
  const obj2 = { style: tmp.headerRow, children: items };
  items = [, ];
  const obj = { style: tmp.container, children: items2 };
  const obj3 = { size: "sm", style: tmp.icon };
  items[0] = _false(GameControllerIcon.GameControllerIcon, obj3);
  const obj4 = { variant: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_TITLE_VARIANT, color: "mobile-text-heading-primary", children: "@game" };
  const Text = Text_Text.Text;
  items[1] = _false(Text, obj4);
  const items1 = [React3(View, obj2), ];
  const obj5 = { style: tmp.description, variant: useGameMentionSearchBarHeight.GAME_MENTION_SEARCH_BAR_DESCRIPTION_VARIANT, color: str, children: string(error ? t.Amioqg : t["1kR88y"]) };
  const Text2 = Text_Text.Text;
  str = "text-muted";
  if (error) {
    str = "text-feedback-critical";
  }
  const intl = tmp5(1113).intl;
  string = intl.string;
  t = tmp5(1113).t;
  const obj6 = { accessible: true, accessibilityRole: "header", children: items1 };
  items1[1] = _false(Text2, obj5);
  items2 = [React3(View, obj6), ];
  const obj7 = { style: tmp.divider };
  items2[1] = _false(_mod8206.FormDivider, obj7);
  return React3(View, obj);
});
const result = size.fileFinishedImporting("modules/game_mentions/native/GameMentionSearchBar.tsx");

export default memoResult;
