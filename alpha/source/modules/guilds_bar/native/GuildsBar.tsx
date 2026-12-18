// Module ID: 18889
// Function ID: 18890
// Name: GuildsBar
// Dependencies: [19, 21, 5327, 18890, 18898, 18727, 18966, 12049, 7119, 6806, 7538, 18967, 2]

// Module 18889 (GuildsBar)
import NativeViewDefault from "NativeView" /* 6806 */;
import FastListDefault from "FastList" /* 7538 */;
import StartupProfilerDefault from "StartupProfiler" /* 12049 */;
import registerSidebarVisibilityMethods from "registerSidebarVisibilityMethods" /* 18727 */;
import useGuildsBarGestureDefault from "useGuildsBarGesture" /* 18890 */;
import useGuildsBarPropsDefault from "useGuildsBarProps" /* 18898 */;
import reactDefault from "react" /* 18966 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let tmp2;
const GuildsBarDragPreviewDefault = tmp2(18967);
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let closure_6 = createStyles.createStyles({ wrapper: { position: "relative", overflow: "visible", flex: 1 } });
const memoResult = react.memo(function GuildsBar(enableHome) {
  let GestureDetector;
  let items1;
  let listDataProps;
  let listProps;
  let obj2;
  let obj3;
  let obj5;
  let onFastListScroll;
  let onFastListScrollWorklet;
  let persistantKeys;
  let scrollPosition;
  let scrollerRef;
  let tmp10;
  let tmp11;
  let flag = enableHome.enableHome;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_6();
  const tmp4 = useGuildsBarGestureDefault();
  const fastListRef = tmp4.fastListRef;
  ({ scrollPosition, gesture, scrollerRef, persistantKeys, onFastListScroll, onFastListScrollWorklet } = tmp4);
  ({ listProps, listDataProps } = useGuildsBarPropsDefault(fastListRef));
  const items = [fastListRef];
  useGuildsBarPropsDefault(fastListRef);
  const effect = react.useEffect(() => {
    const obj = registerSidebarVisibilityMethods;
    const result = obj.registerGuildVisibilityMethod(fastListRef);
  }, items);
  reactDefault(listProps.chunkBase, fastListRef);
  let obj = { profile: fastListRef(12049).Profiles.Guilds, children: closure_4(GestureDetector, obj2) };
  const tmp9 = StartupProfilerDefault;
  obj2 = { gesture, children: tmp10(tmp11, obj3) };
  GestureDetector = fastListRef(7119).GestureDetector;
  obj3 = { style: tmp.wrapper, collapsable: false, nativeID: "guilds-bar-view", children: items1 };
  const obj4 = { ref: fastListRef, manualRef: scrollerRef, disableContentWrappers: true, onScroll: onFastListScroll, onScrollWorklet: onFastListScrollWorklet, scrollPosValue: scrollPosition, stickySectionsVariant: "sticky-mount", optimizeListItemRender: true, persistantKeys, disableRecyclingOnFullCompute: true, style: obj5, nativeID: "guilds-bar-fast-list" };
  tmp11 = NativeViewDefault;
  const tmp12 = FastListDefault;
  const merged = Object.assign(listProps);
  const merged1 = Object.assign(listDataProps);
  obj5 = undefined;
  tmp10 = closure_5;
  if (flag) {
    obj5 = { overflow: "visible" };
  }
  items1 = [closure_4(tmp12, obj4), closure_4(GuildsBarDragPreviewDefault, {})];
  return closure_4(tmp9, obj);
});
let result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBar.tsx");

export default memoResult;
