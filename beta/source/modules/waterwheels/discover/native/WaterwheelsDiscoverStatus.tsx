// Module ID: 18494
// Function ID: 18495
// Name: WaterwheelsDiscoverStatus
// Dependencies: [19, 17, 21, 5188, 575, 18495, 5710, 1113, 2684, 5724, 2]
// Exports: WaterwheelsDiscoverRefreshError, default

// Module 18494 (WaterwheelsDiscoverStatus)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import _modDef2684 from "module_2684" /* 2684 */;
import Text_Text from "Text/Text" /* 5710 */;
import components_Button_Button from "components/Button/Button" /* 5724 */;
import DiscoverFeedSkeletonDefault from "DiscoverFeedSkeleton" /* 18495 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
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
obj2 = { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_24, paddingVertical: nativeDefault.space.PX_48 };
createStyles = createStyles.createStyles;
obj3 = { alignItems: "center", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverStatus.tsx");

export default function WaterwheelsDiscoverStatus(onRetry) {
  let intl;
  let intl2;
  let intl3;
  let items1;
  let items2;
  let retryAfterAt;
  let status;
  let tmp17Result;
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
    tmp17Result = hasOwnProperty(DiscoverFeedSkeletonDefault, {});
  } else {
    let tmp8 = null;
    const obj2 = { style: tmp.container, accessibilityLiveRegion: "polite", children: items2 };
    const obj3 = { style: tmp.copy, children: items1 };
    if ("error" === status) {
      const obj = { variant: "heading-sm/semibold", color: "text-strong", style: tmp.centered, children: intl.string(_modDef2684.vtx6nV) };
      const Heading = Text_Text.Heading;
      intl = intl4.intl;
      tmp8 = hasOwnProperty(Heading, obj);
    }
    items1 = [tmp8, ];
    const obj4 = { variant: "body-sm/normal", color: "text-default", style: tmp.centered, children: intl2.string(_modDef2684["9KIqrW"]) };
    const Text = Text_Text.Text;
    intl2 = intl4.intl;
    items1[1] = hasOwnProperty(Text, obj4);
    items2 = [metroRequire(View, obj3), ];
    const obj5 = { size: "sm", variant: "primary", text: intl3.string(intl4.t["7NqTJn"]), onPress: onRetry, disabled: tmp3 };
    const Button = components_Button_Button.Button;
    intl3 = intl4.intl;
    items2[1] = hasOwnProperty(Button, obj5);
    tmp17Result = tmp17(tmp18, obj2);
  }
  return tmp17Result;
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
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.bannerText, children: intl.string(_modDef2684["4O8kV0"]) };
  const Text = Text_Text.Text;
  intl = intl4.intl;
  items2 = [hasOwnProperty(Text, obj2), ];
  const obj3 = { size: "sm", variant: "secondary", text: intl2.string(intl4.t["7NqTJn"]), onPress: onRetry, disabled: syncExternalStore };
  const Button = components_Button_Button.Button;
  intl2 = intl4.intl;
  items2[1] = hasOwnProperty(Button, obj3);
  return metroRequire(View, obj);
}
