// Module ID: 9136
// Function ID: 9137
// Name: useMediaViewerSyncer
// Dependencies: [19, 9137, 9107, 1662, 5936, 5942, 9138, 9139, 1637, 1715, 9111, 9140, 9113, 2]
// Exports: useHasThumbnails, useMediaViewerSyncer

// Module 9136 (useMediaViewerSyncer)
import _mod1662 from "module_1662" /* 1662 */;
import useStateFromSharedValueDefault from "useStateFromSharedValue" /* 9113 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 9137 */;
import size_mod from "module_2" /* 2 */;

let closure_2;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
({ THUMBNAIL_HEIGHT: closure_4, THUMBNAIL_MAX_WIDTH: hasOwnProperty, THUMBNAIL_MIN_WIDTH: metroRequire, THUMBNAIL_WIDTH_MARGIN: metroImportDefault } = Constants);
let closure_9 = { code: "(function useMediaViewerSyncerTsx1(){let[thumbnailsScrolling,SCROLLING_DRAG,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_DRAG);swipeSource.set('thumbnails');})" };
let closure_10 = { code: "(function useMediaViewerSyncerTsx2(){let[thumbnailsScrolling,SCROLLING_DRAG]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_DRAG);})" };
let closure_11 = { code: "(function useMediaViewerSyncerTsx3(event){let[start,THUMBNAIL_WIDTH_MARGIN,swipeSource,lastIndex,thumbnailsIndex,thumbnailsAnimateTo,NO_THUMBNAIL_TARGET,selectedIndex,viewerScrolling,thumbnailsScrolling,scheduleOnRN,onSelectedIndexChange]=this.__closure;const thumbnails=start+event.contentOffset.x/THUMBNAIL_WIDTH_MARGIN;if(swipeSource.get()==='thumbnails'||Math.abs(Math.round(thumbnails)-thumbnails)<0.01){const index=Math.max(start,Math.min(Math.round(thumbnails),lastIndex));thumbnailsIndex.set(index);}if(thumbnailsAnimateTo.get()!==NO_THUMBNAIL_TARGET){if(thumbnailsIndex.get()===thumbnailsAnimateTo.get()){thumbnailsAnimateTo.set(NO_THUMBNAIL_TARGET);selectedIndex.set(thumbnailsIndex.get());}return;}const wasTouched=viewerScrolling.get()!==0||thumbnailsScrolling.get()!==0;if(swipeSource.get()==='thumbnails'&&wasTouched&&thumbnailsIndex.get()!==selectedIndex.get()){selectedIndex.set(thumbnailsIndex.get());scheduleOnRN(onSelectedIndexChange);}})" };
let closure_12 = { code: "(function useMediaViewerSyncerTsx4(){let[thumbnailsScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('thumbnails');})" };
let closure_13 = { code: "(function useMediaViewerSyncerTsx5(){let[thumbnailsScrolling,SCROLLING_MOMENTUM]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_MOMENTUM);})" };
let closure_14 = { code: "(function useMediaViewerSyncerTsx6(){let[thumbnailsAnimateTo,NO_THUMBNAIL_TARGET,scrollTo,ref,start,THUMBNAIL_WIDTH_MARGIN]=this.__closure;const target=thumbnailsAnimateTo.get();if(target!==NO_THUMBNAIL_TARGET)scrollTo(ref,(target-start)*THUMBNAIL_WIDTH_MARGIN,0,true);})" };
let closure_15 = { code: "(function useMediaViewerSyncerTsx7(){let[viewerScrolling,thumbnailsIndex,viewerPos,scrollTo,ref,start,THUMBNAIL_WIDTH_MARGIN]=this.__closure;if(viewerScrolling.get()===0||thumbnailsIndex.get()===viewerPos.get())return;scrollTo(ref,(viewerPos.get()-start)*THUMBNAIL_WIDTH_MARGIN,0,false);})" };
let closure_16 = { code: "(function useMediaViewerSyncerTsx8(){let[thumbnailsScrolling,interpolate,viewerPos,interpolateInput,interpolateOutput,viewerScrolling,withSpring,Reanimated3DefaultSpringConfig]=this.__closure;const margin=thumbnailsScrolling.get()>0?0:-interpolate(viewerPos.get(),interpolateInput,interpolateOutput,'clamp');return{marginEnd:viewerScrolling.get()>0?margin:withSpring(margin,{...Reanimated3DefaultSpringConfig,overshootClamping:true})};})" };
let closure_17 = { code: "(function useMediaViewerSyncerTsx9(){let[zoomed]=this.__closure;return!zoomed.get();})" };
let closure_18 = { code: "(function useMediaViewerSyncerTsx10(){let[thumbnailsScrolling,THUMBNAIL_MIN_WIDTH,interpolate,viewerPos,index,sourceWidth]=this.__closure;return thumbnailsScrolling.get()>0?THUMBNAIL_MIN_WIDTH:interpolate(viewerPos.get(),[index-1,index,index+1],[THUMBNAIL_MIN_WIDTH,sourceWidth,THUMBNAIL_MIN_WIDTH],'clamp');})" };
let closure_19 = { code: "(function useMediaViewerSyncerTsx11(){let[viewerScrolling,width,withSpring,Reanimated3DefaultSpringConfig,THUMBNAIL_HEIGHT,interpolate,viewerPos,index]=this.__closure;return{width:viewerScrolling.get()>0?width.get():withSpring(width.get(),{...Reanimated3DefaultSpringConfig,overshootClamping:true}),height:THUMBNAIL_HEIGHT,opacity:interpolate(viewerPos.get(),[index-1,index,index+1],[0.4,1,0.4],'clamp')};})" };
let closure_20 = { code: "(function useMediaViewerSyncerTsx12(){let[selectedIndex]=this.__closure;return selectedIndex.get();})" };
let closure_21 = { code: "(function useMediaViewerSyncerTsx13(index){let[pagerIndex]=this.__closure;return pagerIndex.set(index);})" };
let closure_22 = { code: "(function useMediaViewerSyncerTsx14(){let[thumbnailsAnimateTo]=this.__closure;return thumbnailsAnimateTo.get();})" };
let closure_23 = { code: "(function useMediaViewerSyncerTsx15(target,previous){let[NO_THUMBNAIL_TARGET,pagerIndex]=this.__closure;if(previous!==null&&target!==NO_THUMBNAIL_TARGET)pagerIndex.set(target);})" };
let closure_24 = { code: "(function useMediaViewerSyncerTsx16(){let[viewerScrolling,SCROLLING_DRAG,swipeSource,thumbnailsAnimateTo,NO_THUMBNAIL_TARGET]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_DRAG);swipeSource.set('viewer');thumbnailsAnimateTo.set(NO_THUMBNAIL_TARGET);})" };
let closure_25 = { code: "(function useMediaViewerSyncerTsx17(){let[viewerScrolling,SCROLLING_DRAG]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_DRAG);})" };
let closure_26 = { code: "(function useMediaViewerSyncerTsx18(offsetX){let[viewerPos,screenWidth,swipeSource,resolveSelectedIndex,minIndex,maxIndex,pagerIndex,selectedIndex,scheduleOnRN,onSelectedIndexChange]=this.__closure;viewerPos.set(offsetX/screenWidth);if(swipeSource.get()!=='viewer')return;const nearest=resolveSelectedIndex({offsetX:offsetX,pageSize:screenWidth,minIndex:minIndex,maxIndex:maxIndex});if(nearest==null)return;pagerIndex.set(nearest);if(selectedIndex.get()===nearest)return;selectedIndex.set(nearest);scheduleOnRN(onSelectedIndexChange);})" };
let closure_27 = { code: "(function useMediaViewerSyncerTsx19(){let[viewerScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('viewer');})" };
let closure_28 = { code: "(function useMediaViewerSyncerTsx20(){let[viewerScrolling,SCROLLING_MOMENTUM]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_MOMENTUM);})" };
let closure_29 = { code: "(function useMediaViewerSyncerTsx21(){let[selectedIndex]=this.__closure;return selectedIndex.get();})" };
let closure_30 = { code: "(function useMediaViewerSyncerTsx22(index){let[onStartReached,firstIndex,EDGE_REACHED_ITEMS,scheduleOnRN,thumbnailsPerMessage,onEndReached,endIndex]=this.__closure;if(onStartReached!=null&&index<firstIndex+EDGE_REACHED_ITEMS){scheduleOnRN(onStartReached);}if(thumbnailsPerMessage&&onEndReached!=null&&index>=endIndex-EDGE_REACHED_ITEMS){scheduleOnRN(onEndReached,{distanceFromEnd:0});}})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSyncer.tsx");

export function useMediaViewerSyncer(sources) {
  let onStartReached;
  let thumbnailsPerMessage;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  sources = sources.sources;
  let num = sources.firstIndex;
  if (num === undefined) {
    num = 0;
  }
  const initialIndex = sources.initialIndex;
  const onEndReached = sources.onEndReached;
  const onEndReachedThreshold = sources.onEndReachedThreshold;
  ({ thumbnailsPerMessage, onStartReached } = sources);
  if (thumbnailsPerMessage === undefined) {
    thumbnailsPerMessage = false;
  }
  let obj = onEndReached;
  let items = [initialIndex];
  const memo = onEndReached.useMemo(() => {
    let obj2;
    let obj3;
    let obj4;
    let obj5;
    let obj6;
    let obj7;
    let obj8;
    let obj9;
    const obj = { selectedIndex: obj2.makeMutable(initialIndex), thumbnailsIndex: obj3.makeMutable(initialIndex), thumbnailsScrolling: obj4.makeMutable(0), thumbnailsAnimateTo: obj5.makeMutable(NEGATIVE_INFINITY), viewerPos: obj6.makeMutable(initialIndex), viewerScrolling: obj7.makeMutable(0), zoomed: obj8.makeMutable(false), swipeSource: obj9.makeMutable(undefined) };
    obj2 = _mod1662;
    obj3 = _mod1662;
    obj4 = _mod1662;
    obj5 = _mod1662;
    obj6 = _mod1662;
    obj7 = _mod1662;
    obj8 = _mod1662;
    obj9 = _mod1662;
    return obj;
  }, items);
  let selectedIndex = memo.selectedIndex;
  let sum = num + sources.length;
  const tmp3 = sources;
  const tmp4 = initialIndex;
  let tmp5 = sources(initialIndex[3]);
  let items1 = [closure_29, selectedIndex];
  [tmp6, tmp7] = items1;
  function useMediaViewerSyncerTsx21() {
    return _undefined.get();
  }
  let items2 = [tmp7];
  useMediaViewerSyncerTsx21.__closure = items2;
  useMediaViewerSyncerTsx21.__workletHash = 7606430517150;
  useMediaViewerSyncerTsx21.__initData = tmp6;
  let items3 = [closure_30, onStartReached, num, 5, , , , ];
  const useAnimatedReaction = tmp5.useAnimatedReaction;
  items3[4] = tmp3(tmp4[9]).scheduleOnRN;
  items3[5] = thumbnailsPerMessage;
  items3[6] = onEndReached;
  items3[7] = sum;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15] = items3;
  function useMediaViewerSyncerTsx22(arg0) {
    let tmp2 = null != c0;
    const tmp = c0;
    if (tmp2) {
      tmp2 = arg0 < c1 + c2;
    }
    if (tmp2) {
      _undefined(tmp);
    }
    const tmp7 = c4 && null != c5 && arg0 >= c6 - c2;
    if (tmp7) {
      _undefined(c5, { distanceFromEnd: 0 });
    }
  }
  let items4 = [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15];
  useMediaViewerSyncerTsx22.__closure = items4;
  useMediaViewerSyncerTsx22.__workletHash = 15643273037702;
  useMediaViewerSyncerTsx22.__initData = tmp8;
  let animatedReaction = useAnimatedReaction(useMediaViewerSyncerTsx21, useMediaViewerSyncerTsx22);
  let items5 = [sources, num, memo, onEndReached, onEndReachedThreshold, thumbnailsPerMessage];
  return obj.useMemo(() => {
    let closure_129_4;
    let closure_129_5;
    let closure_129_6;
    let closure_129_7;
    let closure_129_8;
    let tmp;
    let tmp2;
    let zoomed;
    let closure_1 = num;
    function onSelectedIndexChange() {
      const obj = swipeSource;
      if ("thumbnails" === swipeSource.get()) {
        const MediaViewerAnalytics = sources(thumbnailsPerMessage[2]).MediaViewerAnalytics;
        MediaViewerAnalytics.markActionPerformed(sources(thumbnailsPerMessage[2]).IncrementableMediaViewerActions.THUMBNAIL_SWIPE);
      } else if ("viewer" === obj.get()) {
        const MediaViewerAnalytics3 = sources(thumbnailsPerMessage[2]).MediaViewerAnalytics;
        MediaViewerAnalytics3.markActionPerformed(sources(thumbnailsPerMessage[2]).IncrementableMediaViewerActions.VIEWER_SWIPE);
      }
      const MediaViewerAnalytics2 = sources(thumbnailsPerMessage[2]).MediaViewerAnalytics;
      MediaViewerAnalytics2.markActionPerformed(sources(thumbnailsPerMessage[2]).IncrementableMediaViewerActions.SELECTED_ITEM_CHANGE);
    }
    function useThumbnailStyle(width, index) {
      let tmp10;
      let tmp11;
      let tmp12;
      let tmp13;
      let tmp16;
      let tmp17;
      let tmp18;
      let tmp19;
      let tmp20;
      let tmp21;
      let tmp22;
      let tmp23;
      let tmp24;
      let tmp7;
      let tmp8;
      let tmp9;
      const bound = Math.max(Math.min(width.width * (onEndReachedThreshold / width.height), closure_2_5), memo);
      let items = [closure_2_18, closure_1_5, memo, , , , ];
      const useDerivedValue = sources(thumbnailsPerMessage[3]).useDerivedValue;
      const tmp5 = sources(thumbnailsPerMessage[3]);
      items[3] = sources(thumbnailsPerMessage[3]).interpolate;
      items[4] = closure_1_7;
      items[5] = index;
      items[6] = bound;
      [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12, tmp13] = items;
      function useMediaViewerSyncerTsx10() {
        let tmp8;
        if (_undefined.get() > 0) {
          tmp8 = c1;
        } else {
          const items = [c4 - 1, c4, c4 + 1];
          const items1 = [c1, c5, c1];
          tmp8 = _undefined2(_undefined3.get(), items, items1, "clamp");
        }
        return tmp8;
      }
      let items1 = [tmp8, tmp9, tmp10, tmp11, tmp12, tmp13];
      useMediaViewerSyncerTsx10.__closure = items1;
      useMediaViewerSyncerTsx10.__workletHash = 11768159525626;
      useMediaViewerSyncerTsx10.__initData = tmp7;
      const derivedValue = useDerivedValue(useMediaViewerSyncerTsx10);
      const items2 = [closure_2_19, closure_1_8, derivedValue, , , , , , ];
      const useAnimatedStyle = tmp3(tmp4[3]).useAnimatedStyle;
      sources(thumbnailsPerMessage[3]);
      items2[3] = sources(thumbnailsPerMessage[4]).withSpring;
      items2[4] = sources(thumbnailsPerMessage[5]).Reanimated3DefaultSpringConfig;
      items2[5] = onEndReachedThreshold;
      items2[6] = sources(thumbnailsPerMessage[3]).interpolate;
      items2[7] = closure_1_7;
      items2[8] = index;
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      [tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items2;
      function useMediaViewerSyncerTsx11() {
        let items;
        let value;
        if (_undefined.get() > 0) {
          value = _undefined2.get();
        } else {
          const obj = { overshootClamping: true };
          const value2 = _undefined2.get();
          const merged = Object.assign(c3);
          value = _undefined3(value2, obj);
        }
        size = { width: value, height, opacity: _undefined4(_undefined5.get(), items, [0.4, 1, 0.4], "clamp") };
        items = [c7 - 1, c7, c7 + 1];
        return size;
      }
      const items3 = [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
      useMediaViewerSyncerTsx11.__closure = items3;
      useMediaViewerSyncerTsx11.__workletHash = 15952100298439;
      useMediaViewerSyncerTsx11.__initData = tmp16;
      return useAnimatedStyle(useMediaViewerSyncerTsx11);
    }
    let selectedIndex = memo.selectedIndex;
    ({ thumbnailsIndex: closure_129_4, thumbnailsScrolling: closure_129_5, thumbnailsAnimateTo: closure_129_6, viewerPos: closure_129_7, viewerScrolling: closure_129_8, zoomed } = memo);
    const swipeSource = memo.swipeSource;
    let obj = {
      index: selectedIndex,
      sources,
      firstIndex: num,
      getSource(arg0) {
        return closure_0[arg0 - start];
      },
      zoomed,
      getThumbnailRange(arg0) {
        const tmp = closure_2;
        if (tmp) {
          const obj2 = sources(thumbnailsPerMessage[6]);
          const messageThumbnailRange = obj2.getMessageThumbnailRange(closure_0, arg0 - start);
          return { start: messageThumbnailRange.start + start, count: messageThumbnailRange.count };
        } else {
          return { start, count: closure_0.length };
        }
      },
      useThumbnailsProps(memo) {
        let tmp10;
        let tmp11;
        let tmp12;
        let tmp13;
        let tmp19;
        let tmp20;
        let tmp21;
        let tmp22;
        let tmp23;
        let tmp24;
        let tmp25;
        let tmp26;
        let tmp27;
        let tmp28;
        let tmp29;
        let tmp30;
        let tmp31;
        let tmp32;
        let tmp33;
        let tmp34;
        let tmp35;
        let tmp36;
        let tmp37;
        let tmp38;
        let tmp42;
        let tmp43;
        let tmp44;
        let tmp45;
        let tmp46;
        let tmp47;
        let tmp48;
        let tmp52;
        let tmp53;
        let tmp54;
        let tmp55;
        let tmp56;
        let tmp57;
        let tmp58;
        let tmp59;
        let tmp64;
        let tmp65;
        let tmp66;
        let tmp67;
        let tmp68;
        let tmp69;
        let tmp7;
        let tmp70;
        let tmp71;
        let tmp72;
        let tmp76;
        let tmp77;
        let tmp8;
        let tmp9;
        let useMediaViewerSyncerTsx1;
        let useMediaViewerSyncerTsx2;
        let useMediaViewerSyncerTsx3;
        let useMediaViewerSyncerTsx4;
        let useMediaViewerSyncerTsx5;
        start = memo.start;
        let tmp = sources;
        const count = memo.count;
        let obj = sources(thumbnailsPerMessage[3]);
        const animatedRef = obj.useAnimatedRef();
        const obj2 = sources(thumbnailsPerMessage[7]);
        const width = obj2.useMediaViewerDimensions().width;
        const rect = num(thumbnailsPerMessage[8])();
        const items = [closure_2_9, , , ];
        items[1] = closure_1_5;
        items[2] = 2;
        items[3] = swipeSource;
        [tmp7, tmp8, tmp9, tmp10] = items;
        let obj3 = { onBeginDrag: useMediaViewerSyncerTsx1, onEndDrag: useMediaViewerSyncerTsx2, onScroll: useMediaViewerSyncerTsx3, onMomentumBegin: useMediaViewerSyncerTsx4, onMomentumEnd: useMediaViewerSyncerTsx5 };
        useMediaViewerSyncerTsx1 = function useMediaViewerSyncerTsx1() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined2.set("thumbnails");
        };
        const items1 = [tmp8, tmp9, tmp10];
        useMediaViewerSyncerTsx1.__closure = items1;
        useMediaViewerSyncerTsx1.__workletHash = 3578295959116;
        useMediaViewerSyncerTsx1.__initData = tmp7;
        const items2 = [closure_2_10, tmp5, 2];
        [tmp11, tmp12, tmp13] = items2;
        useMediaViewerSyncerTsx2 = function useMediaViewerSyncerTsx2() {
          const result = _undefined.set(_undefined.get() & ~c1);
        };
        const items3 = [tmp12, tmp13];
        useMediaViewerSyncerTsx2.__closure = items3;
        useMediaViewerSyncerTsx2.__workletHash = 5863096789454;
        useMediaViewerSyncerTsx2.__initData = tmp11;
        const items4 = [closure_2_11, start, , , , , , , , , , , ];
        items4[2] = closure_2_7;
        items4[3] = swipeSource;
        items4[4] = start + count - 1;
        items4[5] = closure_1_4;
        items4[6] = closure_1_6;
        items4[7] = closure_2_8;
        items4[8] = selectedIndex;
        items4[9] = closure_1_8;
        items4[10] = closure_1_5;
        const useAnimatedScrollHandler = sources(thumbnailsPerMessage[3]).useAnimatedScrollHandler;
        items4[11] = tmp(thumbnailsPerMessage[9]).scheduleOnRN;
        items4[12] = onSelectedIndexChange;
        let c8;
        let c9;
        let c10;
        let c11;
        [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items4;
        useMediaViewerSyncerTsx3 = function useMediaViewerSyncerTsx3(contentOffset) {
          const sum = c0 + contentOffset.contentOffset.x / c1;
          const obj = _undefined;
          const tmp = c0;
          if ("thumbnails" === _undefined.get()) {
            const _Math3 = Math;
            const _Math4 = Math;
            const _Math5 = Math;
            const result = _undefined2.set(Math.max(tmp, Math.min(Math.round(sum), c3)));
          } else {
            const _Math = Math;
            const _Math2 = Math;
          }
          if (_undefined3.get() === c6) {
            const tmp11 = 0 !== _undefined5.get() || 0 !== _undefined6.get();
            let tmp13 = "thumbnails" === obj.get() && tmp11;
            if (tmp13) {
              const value = _undefined2.get();
              tmp13 = value !== _undefined4.get();
            }
            if (tmp13) {
              const result1 = _undefined4.set(_undefined2.get());
              _undefined7(c11);
            }
          } else {
            const value2 = _undefined2.get();
            const obj3 = _undefined2;
            if (value2 === _undefined3.get()) {
              const result2 = obj2.set(tmp8);
              const result3 = _undefined4.set(obj3.get());
            }
          }
        };
        const items5 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
        useMediaViewerSyncerTsx3.__closure = items5;
        useMediaViewerSyncerTsx3.__workletHash = 4425279151608;
        useMediaViewerSyncerTsx3.__initData = tmp19;
        const items6 = [closure_2_12, tmp5, 4, tmp6];
        [tmp32, tmp33, tmp34, tmp35] = items6;
        useMediaViewerSyncerTsx4 = function useMediaViewerSyncerTsx4() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined2.set("thumbnails");
        };
        const items7 = [tmp33, tmp34, tmp35];
        useMediaViewerSyncerTsx4.__closure = items7;
        useMediaViewerSyncerTsx4.__workletHash = 5839468219817;
        useMediaViewerSyncerTsx4.__initData = tmp32;
        const items8 = [closure_2_13, tmp5, 4];
        [tmp36, tmp37, tmp38] = items8;
        useMediaViewerSyncerTsx5 = function useMediaViewerSyncerTsx5() {
          const result = _undefined.set(_undefined.get() & ~c1);
        };
        const items9 = [tmp37, tmp38];
        useMediaViewerSyncerTsx5.__closure = items9;
        useMediaViewerSyncerTsx5.__workletHash = 1652224521449;
        useMediaViewerSyncerTsx5.__initData = tmp36;
        const animatedScrollHandler = useAnimatedScrollHandler(obj3);
        const callback = React.useCallback((arg0) => {
          if (!zoomed.get()) {
            const result = closure_1_6.set(arg0);
            const result1 = swipeSource.set("thumbnails");
          }
        }, []);
        const items10 = [closure_2_14, closure_1_6, closure_2_8, , , , ];
        const useDerivedValue = tmp(tmp2[3]).useDerivedValue;
        tmp(thumbnailsPerMessage[3]);
        items10[3] = tmp(thumbnailsPerMessage[3]).scrollTo;
        items10[4] = animatedRef;
        items10[5] = start;
        items10[6] = closure_2_7;
        [tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48] = items10;
        function useMediaViewerSyncerTsx6() {
          const value = _undefined.get();
          if (value !== c1) {
            _undefined2(c3, (value - c4) * c5, 0, true);
          }
        }
        const items11 = [tmp43, tmp44, tmp45, tmp46, tmp47, tmp48];
        useMediaViewerSyncerTsx6.__closure = items11;
        useMediaViewerSyncerTsx6.__workletHash = 1492374984925;
        useMediaViewerSyncerTsx6.__initData = tmp42;
        const derivedValue = useDerivedValue(useMediaViewerSyncerTsx6);
        const items12 = [closure_2_15, tmp18, closure_1_4, closure_1_7, , , , ];
        const useDerivedValue2 = tmp(tmp2[3]).useDerivedValue;
        tmp(thumbnailsPerMessage[3]);
        items12[4] = tmp(thumbnailsPerMessage[3]).scrollTo;
        items12[5] = animatedRef;
        items12[6] = start;
        items12[7] = closure_2_7;
        [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59] = items12;
        function useMediaViewerSyncerTsx7() {
          let tmp = 0 !== _undefined.get();
          if (tmp) {
            const value = _undefined2.get();
            tmp = value !== _undefined3.get();
          }
          if (tmp) {
            _undefined4(c4, (_undefined3.get() - c5) * c6, 0, false);
          }
        }
        const items13 = [tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59];
        useMediaViewerSyncerTsx7.__closure = items13;
        useMediaViewerSyncerTsx7.__workletHash = 13414176638214;
        useMediaViewerSyncerTsx7.__initData = tmp52;
        const derivedValue2 = useDerivedValue2(useMediaViewerSyncerTsx7);
        const mapped = closure_0.map((item, index) => start + index);
        const mapped1 = closure_0.map((item) => {
          const obj = closure_1_0(closure_1_2[10]);
          size = obj.flattenSource(item);
          num = 0;
          if (null != size) {
            const _Math = Math;
            const _Math2 = Math;
            num = (Math.max(Math.min(size.width * (closure_1_4 / size.height), closure_1_5), closure_1_6) - closure_1_6) / 2;
          }
          return num;
        });
        const items14 = [closure_2_16, tmp5, , , , , , , ];
        const useAnimatedStyle = tmp(tmp2[3]).useAnimatedStyle;
        tmp(thumbnailsPerMessage[3]);
        items14[2] = tmp(thumbnailsPerMessage[3]).interpolate;
        items14[3] = closure_1_7;
        items14[4] = mapped;
        items14[5] = mapped1;
        items14[6] = closure_1_8;
        items14[7] = tmp(thumbnailsPerMessage[4]).withSpring;
        items14[8] = tmp(thumbnailsPerMessage[5]).Reanimated3DefaultSpringConfig;
        let c1;
        let c2;
        let c3;
        let c4;
        let c5;
        let c6;
        let c7;
        [tmp64, tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72] = items14;
        function useMediaViewerSyncerTsx8() {
          num = 0;
          if (_undefined.get() <= 0) {
            num = -_undefined2(_undefined3.get(), c3, c4, "clamp");
          }
          let marginEnd = num;
          if (_undefined4.get() <= 0) {
            const obj = { overshootClamping: true };
            const merged = Object.assign(c7);
            marginEnd = _undefined5(num, obj);
          }
          return { marginEnd };
        }
        const items15 = [tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72];
        useMediaViewerSyncerTsx8.__closure = items15;
        useMediaViewerSyncerTsx8.__workletHash = 12668615773325;
        useMediaViewerSyncerTsx8.__initData = tmp64;
        const animatedStyle = useAnimatedStyle(useMediaViewerSyncerTsx8);
        const diff = (width - tmp14) / 2 - rect.left;
        const diff1 = (width - tmp14) / 2 - rect.right;
        const items16 = [closure_2_17, zoomed];
        let c0;
        [tmp76, tmp77] = items16;
        function useMediaViewerSyncerTsx9() {
          return !_undefined.get();
        }
        const items17 = [tmp77];
        useMediaViewerSyncerTsx9.__closure = items17;
        useMediaViewerSyncerTsx9.__workletHash = 12971898453893;
        useMediaViewerSyncerTsx9.__initData = tmp76;
        const tmpResult6 = tmp(thumbnailsPerMessage[3]);
        const obj4 = { ref: animatedRef, bufferStyle: animatedStyle, headerBufferSize: diff, footerBufferSize: diff1, scrollEnabled: tmpResult6.useDerivedValue(useMediaViewerSyncerTsx9), onScroll: animatedScrollHandler, onSelect: callback, useThumbnailStyle, screenWidth: width };
        return obj4;
      },
      usePagerProps() {
        let tmp10;
        let tmp11;
        let tmp12;
        let tmp13;
        let tmp4;
        let tmp5;
        let tmp6;
        let tmp7;
        let tmp9;
        let tmp = closure_0;
        let obj = closure_0(closure_2[7]);
        const width = obj.useMediaViewerDimensions().width;
        let obj2 = closure_0(closure_2[3]);
        const sharedValue = obj2.useSharedValue(selectedIndex.get());
        let items = [closure_1_20, selectedIndex];
        [tmp4, tmp5] = items;
        function useMediaViewerSyncerTsx12() {
          return _undefined.get();
        }
        let items1 = [tmp5];
        useMediaViewerSyncerTsx12.__closure = items1;
        useMediaViewerSyncerTsx12.__workletHash = 16320079824126;
        useMediaViewerSyncerTsx12.__initData = tmp4;
        let items2 = [closure_1_21, sharedValue];
        [tmp6, tmp7] = items2;
        function useMediaViewerSyncerTsx13(arg0) {
          return _undefined.set(arg0);
        }
        let items3 = [tmp7];
        useMediaViewerSyncerTsx13.__closure = items3;
        useMediaViewerSyncerTsx13.__workletHash = 16212024556939;
        useMediaViewerSyncerTsx13.__initData = tmp6;
        const obj3 = closure_0(closure_2[3]);
        const animatedReaction = obj3.useAnimatedReaction(useMediaViewerSyncerTsx12, useMediaViewerSyncerTsx13);
        let items4 = [closure_1_22, closure_6];
        [tmp9, tmp10] = items4;
        function useMediaViewerSyncerTsx14() {
          return _undefined.get();
        }
        let items5 = [tmp10];
        useMediaViewerSyncerTsx14.__closure = items5;
        useMediaViewerSyncerTsx14.__workletHash = 2804036142520;
        useMediaViewerSyncerTsx14.__initData = tmp9;
        let items6 = [closure_1_23, closure_1_8, sharedValue];
        let c0;
        let c1;
        [tmp11, tmp12, tmp13] = items6;
        function useMediaViewerSyncerTsx15(arg0, arg1) {
          const tmp = null !== arg1 && arg0 !== c0;
          if (tmp) {
            const result = _undefined.set(arg0);
          }
        }
        let items7 = [tmp12, tmp13];
        useMediaViewerSyncerTsx15.__closure = items7;
        useMediaViewerSyncerTsx15.__workletHash = 14966359291331;
        useMediaViewerSyncerTsx15.__initData = tmp11;
        const tmpResult = tmp(closure_2[3]);
        const animatedReaction1 = tmpResult.useAnimatedReaction(useMediaViewerSyncerTsx14, useMediaViewerSyncerTsx15);
        closure_2 = sharedValue;
        const diff = sharedValue + width.length - 1;
        selectedIndex = diff;
        let items8 = [sharedValue, diff, sharedValue, width];
        const obj4 = {
          onScrollWorklets: selectedIndex.useMemo(() => {
            let tmp10;
            let tmp11;
            let tmp12;
            let tmp13;
            let tmp14;
            let tmp15;
            let tmp16;
            let tmp17;
            let tmp18;
            let tmp19;
            let tmp20;
            let tmp21;
            let tmp22;
            let tmp23;
            let tmp24;
            let tmp25;
            let tmp26;
            let tmp27;
            let tmp28;
            let tmp29;
            let tmp3;
            let tmp4;
            let tmp5;
            let tmp6;
            let tmp7;
            let tmp8;
            let tmp9;
            let useMediaViewerSyncerTsx16;
            let useMediaViewerSyncerTsx17;
            let useMediaViewerSyncerTsx18;
            let useMediaViewerSyncerTsx19;
            let useMediaViewerSyncerTsx20;
            const items = [closure_3_24, , , , , ];
            let tmp = closure_2_8;
            items[1] = closure_2_8;
            items[2] = 2;
            items[3] = swipeSource;
            items[4] = closure_2_6;
            items[5] = closure_3_8;
            [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8] = items;
            let obj = { onBeginDrag: useMediaViewerSyncerTsx16, onEndDrag: useMediaViewerSyncerTsx17, onScroll: useMediaViewerSyncerTsx18, onMomentumBegin: useMediaViewerSyncerTsx19, onMomentumEnd: useMediaViewerSyncerTsx20 };
            useMediaViewerSyncerTsx16 = function useMediaViewerSyncerTsx16() {
              const result = closure_1_0.set(closure_1_0.get() | closure_1_1);
              const result1 = closure_1_2.set("viewer");
              const result2 = closure_1_3.set(closure_1_4);
            };
            const items1 = [tmp4, tmp5, tmp6, tmp7, tmp8];
            useMediaViewerSyncerTsx16.__closure = items1;
            useMediaViewerSyncerTsx16.__workletHash = 13698803219084;
            useMediaViewerSyncerTsx16.__initData = tmp3;
            const items2 = [closure_3_25, tmp, 2];
            [tmp9, tmp10, tmp11] = items2;
            useMediaViewerSyncerTsx17 = function useMediaViewerSyncerTsx17() {
              const result = _undefined.set(_undefined.get() & ~c1);
            };
            const items3 = [tmp10, tmp11];
            useMediaViewerSyncerTsx17.__closure = items3;
            useMediaViewerSyncerTsx17.__workletHash = 13199463155903;
            useMediaViewerSyncerTsx17.__initData = tmp9;
            const items4 = [closure_3_26, closure_2_7, width, swipeSource, sources(thumbnailsPerMessage[11]).resolveSelectedIndex, closure_2, selectedIndex, sharedValue, selectedIndex, sources(thumbnailsPerMessage[9]).scheduleOnRN, onSelectedIndexChange];
            let c3;
            let c4;
            let c5;
            let c6;
            let c7;
            let c8;
            let c9;
            [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items4;
            useMediaViewerSyncerTsx18 = function useMediaViewerSyncerTsx18(offsetX) {
              const result = _undefined.set(offsetX / c1);
              const tmp = c1;
              if ("viewer" === _undefined2.get()) {
                const obj = { offsetX, pageSize: tmp, minIndex, maxIndex };
                const tmp6 = _undefined3(obj);
                if (null != tmp6) {
                  const result1 = _undefined4.set(tmp6);
                  const obj2 = _undefined5;
                  if (_undefined5.get() !== tmp6) {
                    const result2 = obj2.set(tmp6);
                    _undefined6(c9);
                  }
                }
              }
            };
            const items5 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
            useMediaViewerSyncerTsx18.__closure = items5;
            useMediaViewerSyncerTsx18.__workletHash = 10134125964854;
            useMediaViewerSyncerTsx18.__initData = tmp12;
            const items6 = [closure_3_27, tmp, 4, swipeSource];
            let c2;
            [tmp23, tmp24, tmp25, tmp26] = items6;
            useMediaViewerSyncerTsx19 = function useMediaViewerSyncerTsx19() {
              const result = _undefined.set(_undefined.get() | c1);
              const result1 = _undefined2.set("viewer");
            };
            const items7 = [tmp24, tmp25, tmp26];
            useMediaViewerSyncerTsx19.__closure = items7;
            useMediaViewerSyncerTsx19.__workletHash = 4763744104597;
            useMediaViewerSyncerTsx19.__initData = tmp23;
            const items8 = [closure_3_28, tmp, 4];
            let c0;
            let c1;
            [tmp27, tmp28, tmp29] = items8;
            useMediaViewerSyncerTsx20 = function useMediaViewerSyncerTsx20() {
              const result = _undefined.set(_undefined.get() & ~c1);
            };
            const items9 = [tmp28, tmp29];
            useMediaViewerSyncerTsx20.__closure = items9;
            useMediaViewerSyncerTsx20.__workletHash = 14512240995099;
            useMediaViewerSyncerTsx20.__initData = tmp27;
            return obj;
          }, items8),
          pagerIndex: sharedValue
        };
        return obj4;
      },
      onEndReached: tmp2,
      onEndReachedThreshold: tmp
    };
    tmp2 = undefined;
    tmp = onEndReachedThreshold;
    if (!thumbnailsPerMessage) {
      tmp2 = onEndReached;
    }
    return obj;
  }, items5);
}
export function useHasThumbnails(syncer) {
  return syncer.getThumbnailRange(useStateFromSharedValueDefault(syncer.index)).count > 1;
}
