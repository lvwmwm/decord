// Module ID: 21054
// Function ID: 21055
// Name: GameOrganizationChannelLinks
// Dependencies: [19, 21, 5327, 5854, 575, 6954, 6899, 5855, 1114, 2706, 2]
// Exports: default

// Module 21054 (GameOrganizationChannelLinks)
import nativeDefault from "native" /* 575 */;
import Stack_Stack from "Stack/Stack" /* 5854 */;
import Text_Text from "Text/Text" /* 5855 */;
import TextControllerIcon2 from "TextControllerIcon" /* 6899 */;
import Card_Card from "Card/Card" /* 6954 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, id;

let c3;
let closure_4;
let tmp2;
let tmp5;
const intl2 = tmp2(1114);
const _modDef2706 = tmp5(2706);
({ jsx: c3, jsxs: closure_4 } = Fragment);
let closure_5 = createStyles.createStyles({ linkText: { flex: 1 } });
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationChannelLinks.tsx");

export default function GameOrganizationChannelLinks(links) {
  let closure_0;
  links = links.links;
  _require = closure_5();
  let obj = {
    spacing: nativeDefault.space.PX_8,
    children: links.map((id) => {
      let channelName;
      let chatName;
      let intl;
      let items;
      let obj4;
      let obj5;
      ({ channelName, chatName } = id);
      id = id.id;
      const Card = Card_Card.Card;
      let obj = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: items };
      const Stack = Stack_Stack.Stack;
      const obj2 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE };
      const TextControllerIcon = TextControllerIcon2.TextControllerIcon;
      items = [_false(TextControllerIcon, obj2), ];
      const Text = Text_Text.Text;
      const tmp4 = React3;
      if (null != chatName) {
        const obj3 = { variant: "body-sm/normal", color: "text-subtle", style: closure_0.linkText, children: intl.format(_modDef2706["zw+ian"], obj4) };
        intl = intl2.intl;
        obj5 = obj3;
        obj4 = {
          channelName,
          chatName,
          channelHook(children, arg1) {
              const obj = { variant: "body-sm/medium", color: "text-strong", children };
              return closure_1_3(closure_1_0(closure_1_2[7]).Text, obj, arg1);
            },
          chatHook(children, arg1) {
              const obj = { variant: "body-sm/medium", color: "text-strong", children };
              return closure_1_3(closure_1_0(closure_1_2[7]).Text, obj, arg1);
            }
        };
      } else {
        obj5 = { variant: "body-sm/medium", color: "text-strong", style: closure_0.linkText, children: channelName };
      }
      const obj6 = { children: tmp4(Stack, obj) };
      items[1] = _false(Text, obj5);
      return _false(Card, obj6, id);
    })
  };
  let Stack = require("Stack/Stack").Stack;
  return closure_3(Stack, obj);
};
