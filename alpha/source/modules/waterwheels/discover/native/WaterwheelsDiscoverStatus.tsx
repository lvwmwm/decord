// Module ID: 18600
// Function ID: 18601
// Name: WaterwheelsDiscoverStatus
// Dependencies: [19, 17, 21, 5242, 575, 1381, 5251, 1113, 2689, 18601, 5762, 5776, 2]
// Exports: WaterwheelsDiscoverRefreshError, default

// Module 18600 (WaterwheelsDiscoverStatus)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import _modDef2689 from "module_2689" /* 2689 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
let react = react_mod;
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

export default function WaterwheelsDiscoverStatus(status) {
  let intl;
  let intl2;
  let intl3;
  let items4;
  let items5;
  let ref;
  let tmp19Result;
  status = status.status;
  const visible = status.visible;
  const visibilityInitialized = status.visibilityInitialized;
  const retryAfterAt = status.retryAfterAt;
  react = undefined;
  const onRetry = status.onRetry;
  const tmp = closure_7();
  let items = [retryAfterAt];
  const items1 = [retryAfterAt];
  const callback = react.useCallback(() => {
    let tmp2 = null != retryAfterAt && tmp > 0;
    if (tmp2) {
      const _Date = Date;
      tmp2 = tmp > Date.now();
    }
    return tmp2;
  }, items);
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
  react = react.useRef(visible);
  const items2 = [visible];
  const layoutEffect = react.useLayoutEffect(() => {
    ref.current = visible;
  }, items2);
  const items3 = [status, visibilityInitialized];
  const effect = react.useEffect(() => {
    const obj = PlatformUtils;
    const current = obj.isIOS() && visibilityInitialized && ref.current;
    if (current) {
      if ("loading" === status) {
        const AccessibilityAnnouncer3 = tmp(5251).AccessibilityAnnouncer;
        const announce3 = AccessibilityAnnouncer3.announce;
        const intl4 = tmp(1113).intl;
        announce3(intl4.string(_modDef2689["71GnER"]), "polite");
      } else if ("error" === tmp4) {
        const AccessibilityAnnouncer2 = tmp(5251).AccessibilityAnnouncer;
        const announce2 = AccessibilityAnnouncer2.announce;
        const intl2 = tmp(1113).intl;
        const items = [intl2.string(_modDef2689.vtx6nV), ];
        const intl3 = tmp(1113).intl;
        items[1] = intl3.string(_modDef2689["9KIqrW"]);
        announce2(items.join(", "), "polite");
      } else {
        const AccessibilityAnnouncer = tmp(5251).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = tmp(1113).intl;
        announce(intl.string(_modDef2689["9KIqrW"]), "polite");
      }
    }
  }, items3);
  if ("loading" === status) {
    tmp19Result = closure_5(visible(visibilityInitialized[9]), {});
  } else {
    let tmp10 = null;
    const obj2 = { style: tmp.container, accessibilityLiveRegion: "polite", children: items5 };
    const obj3 = { style: tmp.copy, children: items4 };
    if ("error" === status) {
      let obj = { variant: "heading-sm/semibold", color: "text-strong", style: tmp.centered, children: intl.string(visible(visibilityInitialized[8]).vtx6nV) };
      const Heading = status(visibilityInitialized[10]).Heading;
      intl = status(visibilityInitialized[7]).intl;
      tmp10 = closure_5(Heading, obj);
    }
    items4 = [tmp10, ];
    const obj4 = { variant: "body-sm/normal", color: "text-default", style: tmp.centered, children: intl2.string(visible(visibilityInitialized[8])["9KIqrW"]) };
    const Text = status(visibilityInitialized[10]).Text;
    intl2 = status(visibilityInitialized[7]).intl;
    items4[1] = closure_5(Text, obj4);
    items5 = [closure_6(View, obj3), ];
    const obj5 = { size: "sm", variant: "primary", text: intl3.string(status(visibilityInitialized[7]).t["7NqTJn"]), onPress: onRetry, disabled: syncExternalStore };
    const Button = status(visibilityInitialized[11]).Button;
    intl3 = status(visibilityInitialized[7]).intl;
    items5[1] = closure_5(Button, obj5);
    tmp19Result = tmp19(tmp20, obj2);
  }
  return tmp19Result;
};
export function WaterwheelsDiscoverRefreshError(visible) {
  let intl;
  let intl2;
  let items4;
  let ref;
  visible = visible.visible;
  const visibilityInitialized = visible.visibilityInitialized;
  const retryAfterAt = visible.retryAfterAt;
  const onRetry = visible.onRetry;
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
  dependencyMap = react.useRef(visible);
  const items2 = [visible];
  const layoutEffect = react.useLayoutEffect(() => {
    ref.current = visible;
  }, items2);
  const items3 = [visibilityInitialized];
  const effect = react.useEffect(() => {
    const obj = PlatformUtils;
    const current = obj.isIOS() && visibilityInitialized && ref.current;
    if (current) {
      const AccessibilityAnnouncer = tmp(5251).AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = tmp(1113).intl;
      announce(intl.string(_modDef2689["4O8kV0"]), "polite");
    }
  }, items3);
  let obj = { style: tmp.banner, accessibilityLiveRegion: "polite", children: items4 };
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.bannerText, children: intl.string(visibilityInitialized(2689)["4O8kV0"]) };
  const Text = visible(5762).Text;
  intl = visible(1113).intl;
  items4 = [closure_5(Text, obj2), ];
  const obj3 = { size: "sm", variant: "secondary", text: intl2.string(visible(1113).t["7NqTJn"]), onPress: onRetry, disabled: syncExternalStore };
  const Button = visible(5776).Button;
  intl2 = visible(1113).intl;
  items4[1] = closure_5(Button, obj3);
  return closure_6(View, obj);
}
