// Module ID: 18363
// Function ID: 18364
// Name: InterestTrendingGames
// Dependencies: [19, 17, 21, 5218, 575, 18364, 14771, 5736, 1113, 2712, 6823, 9331, 2]
// Exports: default

// Module 18363 (InterestTrendingGames)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { content: obj2, title: obj3 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { paddingBottom: nativeDefault.space.PX_8 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestTrendingGames.tsx");

export default function InterestTrendingGames(arg0) {
  let error;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items;
  let loading;
  let rows;
  ({ selection: require, onGamePress: importDefault } = arg0);
  let found;
  let tmp = closure_6();
  ({ rows, loading, error } = require("useGlobalDiscoveryTrendingGames")());
  require("useGlobalDiscoveryTrendingGames")();
  const mapped = rows.map((game) => game.game);
  found = mapped.filter(require("WidgetUtils").isGameAllowedInGameWidgets);
  let obj = { style: tmp.content, children: items };
  let obj2 = { variant: "body-sm/semibold", color: "text-muted", style: tmp.title, children: intl.string(require("intl").t.TsWCdW) };
  const Heading = require("Text/Text").Heading;
  intl = require("intl").intl;
  items = [closure_4(Heading, obj2), , , , ];
  let tmp8Result = loading;
  const tmp6 = closure_5;
  const tmp7 = View;
  if (tmp8Result) {
    const obj3 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(require("intl").t.ZTNur7) };
    const Text = tmp5(tmp3[7]).Text;
    intl2 = tmp5(tmp3[8]).intl;
    tmp8Result = tmp8(Text, obj3);
  }
  items[1] = tmp8Result;
  let tmp8Result3 = null != error;
  if (tmp8Result3) {
    const obj4 = { variant: "body-sm/normal", color: "text-muted", children: intl3.string(require("module_2712")["+np3yH"]) };
    const Text2 = tmp5(tmp3[7]).Text;
    intl3 = tmp5(tmp3[8]).intl;
    tmp8Result3 = tmp8(Text2, obj4);
  }
  items[2] = tmp8Result3;
  let tmp8Result4 = !loading && null == error && 0 === found.length;
  if (tmp8Result4) {
    const obj5 = { variant: "body-sm/normal", color: "text-muted", children: intl4.string(require("module_2712").V7UsE0) };
    const Text3 = tmp5(tmp3[7]).Text;
    intl4 = tmp5(tmp3[8]).intl;
    tmp8Result4 = tmp8(Text3, obj5);
  }
  items[3] = tmp8Result4;
  items[4] = found.map((game, index) => {
    let obj2;
    let tmp;
    const obj = {
      label: game.name,
      icon: closure_1_4(tmp, obj2),
      start: 0 === index,
      end: index === found.length - 1,
      checked: game.includes(game.id),
      onPress() {
        return importDefault(game.id);
      }
    };
    const TableCheckboxRow = require("TableCheckboxRow").TableCheckboxRow;
    obj2 = { game, size: require("native").space.PX_24, fallback: "placeholder" };
    tmp = require("GameActivityIcon");
    return closure_1_4(TableCheckboxRow, obj, game.id);
  });
  return tmp6(tmp7, obj);
};
