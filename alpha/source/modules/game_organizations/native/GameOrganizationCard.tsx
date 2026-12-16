// Module ID: 20961
// Function ID: 20962
// Name: GameOrganizationCard
// Dependencies: [19, 21, 575, 5310, 12338, 6929, 5830, 12341, 5831, 6027, 7751, 6884, 1114, 2693, 2]
// Exports: default

// Module 20961 (GameOrganizationCard)
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5831 */;
import FastImageDefault from "FastImage" /* 6027 */;
import getGameOrganizationGameDisplay from "getGameOrganizationGameDisplay" /* 12338 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12341 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let size;
({ jsx: c3, jsxs: closure_4 } = Fragment);
const PX_16 = nativeDefault.space.PX_16;
let obj = { details: { flex: 1 }, gameIcon: size };
size = { width: PX_16, height: PX_16, borderRadius: nativeDefault.radii.xs };
let closure_6 = createStyles.createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationCard.tsx");

export default function GameOrganizationCard(trailing) {
  let application;
  let game;
  let gameOrganization;
  let items;
  let items1;
  let items2;
  let items3;
  let maxMembers;
  let memberCount;
  ({ gameOrganization, application, game } = trailing);
  trailing = trailing.trailing;
  const tmp = closure_6();
  ({ memberCount, maxMembers } = gameOrganization);
  let name;
  if (game != null) {
    name = game.name;
  }
  if (name == null) {
    let name1;
    if (application != null) {
      name1 = application.name;
    }
    name = name1;
  }
  let iconURL;
  const getGameOrganizationGameIconURL = getGameOrganizationGameDisplay.getGameOrganizationGameIconURL;
  getGameOrganizationGameDisplay;
  if (application != null) {
    iconURL = application.getIconURL(PX_16);
  }
  if (iconURL == null) {
    iconURL = null;
  }
  const gameOrganizationGameIconURL = getGameOrganizationGameIconURL({ iconUrl: iconURL }, game, PX_16);
  const Card = tmp4(6929).Card;
  const obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: items };
  const Stack = tmp4(5830).Stack;
  const obj2 = { iconUrl: gameOrganization.iconUrl, size: 64, borderRadius: nativeDefault.radii.md, fallback: "guild" };
  const tmp13 = GameOrganizationIconDefault;
  items = [_false(tmp13, obj2), , ];
  const obj3 = { spacing: nativeDefault.space.PX_4, style: tmp.details, children: items1 };
  const Stack2 = tmp4(5830).Stack;
  items1 = [, , ];
  const obj4 = { variant: "body-md/semibold", color: "text-strong", children: gameOrganization.name };
  items1[0] = _false(Text_Text.Text, obj4);
  let tmp11Result = null;
  if (null != name) {
    let tmp12Result2;
    const obj5 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: items2 };
    const Stack3 = tmp4(5830).Stack;
    const tmp12Result = FastImageDefault;
    if (null != gameOrganizationGameIconURL) {
      tmp12Result2 = { uri: gameOrganizationGameIconURL };
      const obj6 = { uri: gameOrganizationGameIconURL };
    } else {
      tmp12Result2 = tmp12(7751);
    }
    const obj7 = { source: tmp12Result2, style: tmp.gameIcon };
    items2 = [_false(tmp12Result, obj7), ];
    const obj8 = { variant: "body-sm/medium", color: "text-subtle", children: name };
    items2[1] = _false(Text_Text.Text, obj8);
    tmp11Result = tmp11(Stack3, obj5);
  }
  items1[1] = tmp11Result;
  let tmp11Result2 = null;
  if (null != memberCount) {
    const obj9 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: items3 };
    const Stack4 = tmp4(5830).Stack;
    const obj10 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
    const GroupIcon = tmp4(6884).GroupIcon;
    items3 = [_false(GroupIcon, obj10), ];
    let formatToPlainStringResult = memberCount;
    const Text = tmp4(5831).Text;
    if (null != maxMembers) {
      const intl = tmp4(1114).intl;
      const obj11 = { count: memberCount, max: maxMembers };
      formatToPlainStringResult = intl.formatToPlainString(tmp12(2693).VuENGl, obj11);
    }
    const obj12 = { variant: "body-sm/medium", color: "text-subtle", children: formatToPlainStringResult };
    items3[1] = _false(Text, obj12);
    tmp11Result2 = tmp11(Stack4, obj9);
  }
  items1[2] = tmp11Result2;
  const obj13 = { children: React3(Stack, obj) };
  items[1] = React3(Stack2, obj3);
  items[2] = trailing;
  return _false(Card, obj13);
};
