// Module ID: 18274
// Function ID: 18275
// Name: WaterwheelsDiscoverStatus
// Dependencies: [19, 17, 21, 5154, 575, 18275, 5672, 1112, 2711, 5686, 2]
// Exports: WaterwheelsDiscoverRefreshError, default

// Module 18274 (WaterwheelsDiscoverStatus)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1112 */;
import _modDef2711 from "module_2711" /* 2711 */;
import Text_Text from "Text/Text" /* 5672 */;
import components_Button_Button from "components/Button/Button" /* 5686 */;
import DiscoverFeedSkeletonDefault from "DiscoverFeedSkeleton" /* 18275 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, copy: obj3, centered: { textAlign: "center" }, banner: obj4, bannerText: { flex: 1 } };
obj2 = { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_24 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", gap: nativeDefault.space.PX_4 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverStatus.tsx");

export default function WaterwheelsDiscoverStatus(onRetry) {
  let intl;
  let intl2;
  let items1;
  let items2;
  let retryAfterAt;
  let status;
  let string;
  let tmp10Result;
  let vtx6nV;
  ({ status, retryAfterAt } = onRetry);
  onRetry = onRetry.onRetry;
  const tmp = closure_7();
  const items = [retryAfterAt];
  [][0] = retryAfterAt;
  const callback = react.useCallback(() => {
    let tmp2 = null != retryAfterAt && tmp > 0;
    if (tmp2) {
      const _Date = Date;
      tmp2 = tmp > Date.now();
    }
    return tmp2;
  }, items);
  if ("loading" === status) {
    tmp10Result = hasOwnProperty(DiscoverFeedSkeletonDefault, {});
  } else {
    let tmp4;
    const obj2 = { style: tmp.container, accessibilityLiveRegion: "polite", children: items2 };
    const obj3 = { style: tmp.copy, children: items1 };
    const obj4 = { variant: "heading-sm/semibold", color: "text-strong", style: tmp.centered, children: string(vtx6nV) };
    const Heading = Text_Text.Heading;
    const intl3 = intl4.intl;
    string = intl3.string;
    const tmp17 = _modDef2711;
    if ("empty" === status) {
      vtx6nV = tmp17.gv4HTM;
      tmp4 = tmp16;
    } else {
      vtx6nV = tmp17.vtx6nV;
      tmp4 = tmp16;
    }
    items1 = [hasOwnProperty(Heading, obj4), ];
    let tmp12Result = null;
    if ("empty" === status) {
      const obj = { variant: "body-sm/normal", color: "text-subtle", style: tmp.centered, children: intl.string(tmp4(2711)["9KIqrW"]) };
      const Text = tmp13(5672).Text;
      intl = tmp13(1112).intl;
      tmp12Result = tmp12(Text, obj);
    }
    items1[1] = tmp12Result;
    items2 = [metroRequire(View, obj3), ];
    const obj5 = { size: "sm", variant: "secondary", text: intl2.string(tmp4(2711).DClDU4), onPress: onRetry, disabled: tmp3 };
    const Button = tmp13(5686).Button;
    intl2 = tmp13(1112).intl;
    items2[1] = hasOwnProperty(Button, obj5);
    tmp10Result = tmp10(tmp11, obj2);
  }
  return tmp10Result;
};
export function WaterwheelsDiscoverRefreshError(retryAfterAt) {
  let intl;
  let intl2;
  let items2;
  retryAfterAt = retryAfterAt.retryAfterAt;
  const onRetry = retryAfterAt.onRetry;
  const tmp = closure_7();
  const items = [retryAfterAt];
  const items1 = [retryAfterAt];
  const callback = react.useCallback(() => {
    let tmp2 = null != retryAfterAt && tmp > 0;
    if (tmp2) {
      const _Date = Date;
      tmp2 = tmp > Date.now();
    }
    return tmp2;
  }, items);
  const obj = { style: tmp.banner, accessibilityLiveRegion: "polite", children: items2 };
  const syncExternalStore = react.useSyncExternalStore(react.useCallback((fn) => {
    let closure_1;
    let closure_0 = fn;
    function checkDeadline() {
      let num = retryAfterAt;
      if (retryAfterAt == null) {
        num = 0;
      }
      const diff = num - Date.now();
      if (diff > 0) {
        const _setTimeout = setTimeout;
        const _Math = Math;
        const timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
      } else {
        fn();
      }
    }
    let num = closure_0;
    if (closure_0 == null) {
      num = 0;
    }
    let diff = num - Date.now();
    if (diff > 0) {
      let _setTimeout = setTimeout;
      let _Math = Math;
      let timeout = setTimeout(checkDeadline, Math.min(diff, 2147483647));
    } else {
      fn();
    }
    return () => clearTimeout(closure_1);
  }, items1), callback);
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.bannerText, children: intl.string(_modDef2711["4O8kV0"]) };
  const Text = Text_Text.Text;
  intl = intl4.intl;
  items2 = [hasOwnProperty(Text, obj2), ];
  const obj3 = { size: "sm", variant: "secondary", text: intl2.string(_modDef2711.DClDU4), onPress: onRetry, disabled: syncExternalStore };
  const Button = components_Button_Button.Button;
  intl2 = intl4.intl;
  items2[1] = hasOwnProperty(Button, obj3);
  return metroRequire(View, obj);
}
