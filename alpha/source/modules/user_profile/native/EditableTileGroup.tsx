// Module ID: 16580
// Function ID: 16581
// Name: EditableTileGroup
// Dependencies: [19, 17, 21, 5242, 575, 5762, 8759, 1113, 2]
// Exports: EditableTileGroup

// Module 16580 (EditableTileGroup)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, labelRow: obj3, tiles: obj4, tile: { flex: 1 } };
obj2 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileGroup.tsx");

export function EditableTileGroup(showNitroIcon) {
  let Children;
  let intl;
  let items;
  let items1;
  let tile;
  let flag = showNitroIcon.showNitroIcon;
  const heading = showNitroIcon.heading;
  if (flag === undefined) {
    flag = false;
  }
  const children = showNitroIcon.children;
  const tmp = closure_7();
  _require = tmp;
  let obj = { style: tmp.container, children: items1 };
  const obj2 = { style: tmp.labelRow, children: items };
  items = [closure_5(require("Text/Text").Text, { accessibilityRole: "header", variant: "body-sm/semibold", color: "text-strong", children: heading }), ];
  if (flag) {
    const obj3 = { size: "xs", color: nativeDefault.colors.TEXT_STRONG, accessibilityLabel: intl.string(require("intl").t["5AFxuK"]) };
    const NitroWheelIcon = tmp5(8759).NitroWheelIcon;
    intl = tmp5(1113).intl;
    flag = tmp4(NitroWheelIcon, obj3);
  }
  items[1] = flag;
  items1 = [closure_6(View, obj2), ];
  const obj4 = {
    style: tmp.tiles,
    children: Children.map(children, (children) => {
      const obj = { style: tile.tile, children };
      return hasOwnProperty(View, obj);
    })
  };
  Children = react.Children;
  items1[1] = closure_5(View, obj4);
  return closure_6(View, obj);
}
