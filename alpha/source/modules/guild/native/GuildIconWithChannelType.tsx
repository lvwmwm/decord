// Module ID: 14277
// Function ID: 14278
// Name: GuildIconWithChannelType
// Dependencies: [19, 17, 21, 6871, 575, 5396, 14059, 9029, 1189, 6918, 2]
// Exports: GuildIconWithChannelType

// Module 14277 (GuildIconWithChannelType)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import GuildIcon from "GuildIcon" /* 6871 */;
import utils_ChannelUtils from "utils/ChannelUtils" /* 6918 */;
import ClipView from "ClipView" /* 9029 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

const GuildIconDefault = GuildIcon;

let hasOwnProperty;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const GuildIconWithChannelTypeSizes = { SMALL_32: "SMALL_32", LARGE_48: "LARGE_48" };
let obj2 = {};
let obj3 = { pileSize: 32, guildIconSize: GuildIcon.GuildIconSizes.XSMALL, typeIconSize: 12, typeIconPadding: 4, gap: 3 };
obj2[GuildIconWithChannelTypeSizes.SMALL_32] = obj3;
let obj4 = { pileSize: 48, guildIconSize: GuildIcon.GuildIconSizes.LARGE, typeIconSize: 12, typeIconPadding: nativeDefault.space.PX_4, gap: nativeDefault.space.PX_4 };
obj2[GuildIconWithChannelTypeSizes.LARGE_48] = obj4;
let closure_9 = createStyles.createStyles((arg0) => {
  let BACKGROUND_MOD_STRONG;
  let tmp5;
  const colors = nativeDefault.colors;
  const tmp3 = arg0;
  if (tmp3) {
    BACKGROUND_MOD_STRONG = colors.ICON_OVERLAY_DARK;
    tmp5 = tmp;
  } else {
    BACKGROUND_MOD_STRONG = colors.BACKGROUND_MOD_STRONG;
    tmp5 = tmp;
  }
  const obj = { typeIconWrapper: { backgroundColor: BACKGROUND_MOD_STRONG, borderRadius: tmp5(575).radii.round, width: 20 } };
  ({ backgroundColor: BACKGROUND_MOD_STRONG, borderRadius: tmp5(575).radii.round, width: 20 });
  return obj;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/guild/native/GuildIconWithChannelType.tsx");

export { GuildIconWithChannelTypeSizes };
export function GuildIconWithChannelType(arg0) {
  let IconComponent;
  let channel;
  let guildIconSize;
  let items3;
  let items4;
  let obj;
  let tmp;
  let tmp15Result;
  let tmp5Result;
  let typeIconSize;
  ({ size, IconComponent } = arg0);
  ({ "aria-label": tmp, channel } = arg0);
  const merged = Object.assign(arg0, Object.assign({ "aria-label": 0, size: 0, channel: 0, IconComponent: 0 }));
  typeIconSize = undefined;
  ({ guildIconSize, typeIconSize } = obj2[size]);
  const typeIconPadding = tmp4.typeIconPadding;
  const gap = tmp4.gap;
  const pileSize = tmp4.pileSize;
  const tmp3 = closure_9(null != IconComponent);
  const tmp7 = GuildIcon.ImageSizes[guildIconSize];
  let closure_2 = tmp7;
  const sum = typeIconSize + 2 * typeIconPadding;
  let c3 = sum;
  let items = [tmp7, sum];
  const result = (pileSize - sum - gap) / tmp7;
  const items1 = [typeIconPadding, sum];
  const memo = react.useMemo(() => {
    const items = [closure_2, c3];
    return items;
  }, items);
  const items2 = [typeIconSize];
  const memo1 = react.useMemo(() => {
    size = { width: _undefined, height: _undefined, padding: typeIconPadding };
    return size;
  }, items1);
  const memo2 = react.useMemo(() => {
    size = { width: typeIconSize, height: typeIconSize };
    return size;
  }, items2);
  if (size === obj.LARGE_48) {
    let tmp14Result;
    if (null == IconComponent) {
      obj2 = { size: guildIconSize };
      const tmp24 = GuildIconDefault;
      const merged1 = Object.assign(merged);
      tmp14Result = hasOwnProperty(tmp24, obj2);
    }
    return tmp14Result;
  }
  const diff = 1 - result;
  obj = { "aria-label": tmp, shape: ClipView.CutoutShape.Circle, size: memo, gap, depthX: diff, depthY: diff, children: items3 };
  const Pile = tmp5(14059).Pile;
  const obj3 = { size: guildIconSize };
  const tmp17 = GuildIconDefault;
  const merged2 = Object.assign(merged);
  items3 = [hasOwnProperty(tmp17, obj3), ];
  const obj4 = { style: items4, children: tmp15Result };
  items4 = [tmp3.typeIconWrapper, memo1];
  const tmp14 = metroRequire;
  const tmp19 = View;
  if (null != IconComponent) {
    const obj5 = { size: "xxs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
    tmp15Result = tmp15(IconComponent, obj5);
  } else {
    const obj6 = { style: memo2, source: tmp5Result.getChannelIcon(channel) };
    const Icon = tmp5(1189).Icon;
    tmp5Result = utils_ChannelUtils;
    tmp15Result = tmp15(Icon, obj6);
  }
  items3[1] = hasOwnProperty(tmp19, obj4);
  tmp14Result = tmp14(Pile, obj);
}
