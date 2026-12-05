// Module ID: 20231
// Function ID: 20232
// Name: InterestPickedGames
// Dependencies: [19, 17, 21, 575, 5186, 14835, 13501, 1113, 2682, 8765, 5903, 5707, 2]
// Exports: default

// Module 20231 (InterestPickedGames)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5707 */;
import FastImageDefault from "FastImage" /* 5903 */;
import useGameRecordsDefault from "useGameRecords" /* 14835 */;
import react from "react" /* 19 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let obj2;
let size;
let size1;
const View = react_native.View;
const jsx = Fragment.jsx;
const PX_24 = nativeDefault.space.PX_24;
let createStyles = createStyles_mod;
const obj = { container: obj2, icon: size, fallback: size1 };
obj2 = { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
size = { width: PX_24, height: PX_24, borderRadius: nativeDefault.radii.sm };
size1 = { width: PX_24, height: PX_24, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, alignItems: "center", justifyContent: "center" };
let closure_6 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestPickedGames.tsx");

export default function InterestPickedGames(gameIds) {
  let formatToPlainString;
  let icon;
  let mapped;
  let obj3;
  let z5uqej;
  gameIds = gameIds.gameIds;
  let tmp = closure_6();
  _require = tmp;
  const arr = useGameRecordsDefault(gameIds);
  let tmp4 = null;
  if (0 !== arr.length) {
    ({
      "aria-label": formatToPlainString(z5uqej, obj3),
      shape: require("ClipView").CutoutShape.RoundedRect,
      size: PX_24,
      gap: nativeDefault.space.PX_4 / 2,
      depthX: 0.25,
      children: arr.map((getIconURL) => {
          let name;
          let tmp8;
          let iconURL = getIconURL.getIconURL(PX_24);
          const tmp = PX_24;
          if (iconURL == null) {
            iconURL = getIconURL.getCoverURL(tmp);
          }
          if (null != iconURL) {
            const obj3 = { uri: iconURL };
            tmp8 = jsx(FastImageDefault, { accessible: false, source: obj3, style: icon.icon, resizeMode: "cover" }, getIconURL.id);
          } else {
            ({ variant: "body-xs/semibold", lineClamp: 1, children: name.slice(0, 1) });
            name = getIconURL.name;
            const Text = Text_Text.Text;
            tmp8 = <View key={arg0.id} accessible={false} style={closure_0.fallback}>{null}</View>;
          }
          return tmp8;
        })
    });
    const Pile = require("Pile").Pile;
    const intl = require("intl").intl;
    formatToPlainString = intl.formatToPlainString;
    obj3 = { games: mapped.join(", ") };
    z5uqej = tmp2(2682).z5uqej;
    mapped = arr.map((name) => name.name);
    let tmp8 = PX_24;
    tmp4 = <View style={tmp.container}>{null}</View>;
  }
  return tmp4;
};
