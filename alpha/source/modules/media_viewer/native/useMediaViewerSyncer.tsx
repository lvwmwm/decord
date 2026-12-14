// Module ID: 8946
// Function ID: 8947
// Name: useMediaViewerSyncer
// Dependencies: [19, 8947, 8917, 1659, 5773, 5779, 8948, 1634, 1712, 8921, 8949, 2]
// Exports: useMediaViewerSyncer

// Module 8946 (useMediaViewerSyncer)
import _mod1659 from "module_1659" /* 1659 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 8947 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
({ THUMBNAIL_HEIGHT: closure_4, THUMBNAIL_MAX_WIDTH: hasOwnProperty, THUMBNAIL_MIN_WIDTH: metroRequire, THUMBNAIL_WIDTH_MARGIN: metroImportDefault } = Constants);
let closure_8 = { code: "(function useMediaViewerSyncerTsx1(){let[thumbnailsScrolling,SCROLLING_DRAG,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_DRAG);swipeSource.set('thumbnails');})" };
let closure_9 = { code: "(function useMediaViewerSyncerTsx2(){let[thumbnailsScrolling,SCROLLING_DRAG]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_DRAG);})" };
let closure_10 = { code: "(function useMediaViewerSyncerTsx3(event){let[THUMBNAIL_WIDTH_MARGIN,swipeSource,maxIndex,thumbnailsIndex,thumbnailsAnimateTo,selectedIndex,viewerScrolling,thumbnailsScrolling,scheduleOnRN,onSelectedIndexChange]=this.__closure;const thumbnails=event.contentOffset.x/THUMBNAIL_WIDTH_MARGIN;if(swipeSource.get()==='thumbnails'||Math.abs(Math.round(thumbnails)-thumbnails)<0.01){const index=Math.max(0,Math.min(Math.round(thumbnails),maxIndex));thumbnailsIndex.set(index);}if(thumbnailsAnimateTo.get()>=0){if(thumbnailsIndex.get()===thumbnailsAnimateTo.get()){thumbnailsAnimateTo.set(-1);selectedIndex.set(thumbnailsIndex.get());}return;}const wasTouched=viewerScrolling.get()!==0||thumbnailsScrolling.get()!==0;if(swipeSource.get()==='thumbnails'&&wasTouched&&thumbnailsIndex.get()!==selectedIndex.get()){selectedIndex.set(thumbnailsIndex.get());scheduleOnRN(onSelectedIndexChange);}})" };
let closure_11 = { code: "(function useMediaViewerSyncerTsx4(){let[thumbnailsScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('thumbnails');})" };
let closure_12 = { code: "(function useMediaViewerSyncerTsx5(){let[thumbnailsScrolling,SCROLLING_MOMENTUM]=this.__closure;thumbnailsScrolling.set(thumbnailsScrolling.get()&~SCROLLING_MOMENTUM);})" };
let closure_13 = { code: "(function useMediaViewerSyncerTsx6(){let[thumbnailsAnimateTo,scrollTo,ref,THUMBNAIL_WIDTH_MARGIN]=this.__closure;const target=thumbnailsAnimateTo.get();if(target>=0)scrollTo(ref,target*THUMBNAIL_WIDTH_MARGIN,0,true);})" };
let closure_14 = { code: "(function useMediaViewerSyncerTsx7(){let[viewerScrolling,thumbnailsIndex,viewerPos,scrollTo,ref,THUMBNAIL_WIDTH_MARGIN]=this.__closure;if(viewerScrolling.get()===0||thumbnailsIndex.get()===viewerPos.get())return;scrollTo(ref,viewerPos.get()*THUMBNAIL_WIDTH_MARGIN,0,false);})" };
let closure_15 = { code: "(function useMediaViewerSyncerTsx8(){let[thumbnailsScrolling,interpolate,viewerPos,interpolateInput,interpolateOutput,viewerScrolling,withSpring,Reanimated3DefaultSpringConfig]=this.__closure;const margin=thumbnailsScrolling.get()>0?0:-interpolate(viewerPos.get(),interpolateInput,interpolateOutput,'clamp');return{marginEnd:viewerScrolling.get()>0?margin:withSpring(margin,{...Reanimated3DefaultSpringConfig,overshootClamping:true})};})" };
let closure_16 = { code: "(function useMediaViewerSyncerTsx9(){let[zoomed]=this.__closure;return!zoomed.get();})" };
let closure_17 = { code: "(function useMediaViewerSyncerTsx10(){let[thumbnailsScrolling,THUMBNAIL_MIN_WIDTH,interpolate,viewerPos,index,sourceWidth]=this.__closure;return thumbnailsScrolling.get()>0?THUMBNAIL_MIN_WIDTH:interpolate(viewerPos.get(),[index-1,index,index+1],[THUMBNAIL_MIN_WIDTH,sourceWidth,THUMBNAIL_MIN_WIDTH],'clamp');})" };
let closure_18 = { code: "(function useMediaViewerSyncerTsx11(){let[viewerScrolling,width,withSpring,Reanimated3DefaultSpringConfig,THUMBNAIL_HEIGHT,interpolate,viewerPos,index]=this.__closure;return{width:viewerScrolling.get()>0?width.get():withSpring(width.get(),{...Reanimated3DefaultSpringConfig,overshootClamping:true}),height:THUMBNAIL_HEIGHT,opacity:interpolate(viewerPos.get(),[index-1,index,index+1],[0.4,1,0.4],'clamp')};})" };
let closure_19 = { code: "(function useMediaViewerSyncerTsx12(){let[selectedIndex]=this.__closure;return selectedIndex.get();})" };
let closure_20 = { code: "(function useMediaViewerSyncerTsx13(index){let[pagerIndex]=this.__closure;return pagerIndex.set(index);})" };
let closure_21 = { code: "(function useMediaViewerSyncerTsx14(){let[thumbnailsAnimateTo]=this.__closure;return thumbnailsAnimateTo.get();})" };
let closure_22 = { code: "(function useMediaViewerSyncerTsx15(target,previous){let[pagerIndex]=this.__closure;if(previous!==null&&target!==-1)pagerIndex.set(target);})" };
let closure_23 = { code: "(function useMediaViewerSyncerTsx16(){let[viewerScrolling,SCROLLING_DRAG,swipeSource,thumbnailsAnimateTo]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_DRAG);swipeSource.set('viewer');thumbnailsAnimateTo.set(-1);})" };
let closure_24 = { code: "(function useMediaViewerSyncerTsx17(){let[viewerScrolling,SCROLLING_DRAG]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_DRAG);})" };
let closure_25 = { code: "(function useMediaViewerSyncerTsx18(offsetX){let[viewerPos,screenWidth,swipeSource,resolveSelectedIndex,maxIndex,pagerIndex,selectedIndex,scheduleOnRN,onSelectedIndexChange]=this.__closure;viewerPos.set(offsetX/screenWidth);if(swipeSource.get()!=='viewer')return;const nearest=resolveSelectedIndex({offsetX:offsetX,pageSize:screenWidth,maxIndex:maxIndex});if(nearest==null)return;pagerIndex.set(nearest);if(selectedIndex.get()===nearest)return;selectedIndex.set(nearest);scheduleOnRN(onSelectedIndexChange);})" };
let closure_26 = { code: "(function useMediaViewerSyncerTsx19(){let[viewerScrolling,SCROLLING_MOMENTUM,swipeSource]=this.__closure;viewerScrolling.set(viewerScrolling.get()|SCROLLING_MOMENTUM);swipeSource.set('viewer');})" };
let closure_27 = { code: "(function useMediaViewerSyncerTsx20(){let[viewerScrolling,SCROLLING_MOMENTUM]=this.__closure;viewerScrolling.set(viewerScrolling.get()&~SCROLLING_MOMENTUM);})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSyncer.tsx");

export function useMediaViewerSyncer(sources) {
  sources = sources.sources;
  const initialIndex = sources.initialIndex;
  const onEndReached = sources.onEndReached;
  const onEndReachedThreshold = sources.onEndReachedThreshold;
  let items = [initialIndex];
  const memo = onEndReachedThreshold.useMemo(() => {
    let obj2;
    let obj3;
    let obj4;
    let obj5;
    let obj6;
    let obj7;
    let obj8;
    let obj9;
    const obj = { selectedIndex: obj2.makeMutable(initialIndex), thumbnailsIndex: obj3.makeMutable(initialIndex), thumbnailsScrolling: obj4.makeMutable(0), thumbnailsAnimateTo: obj5.makeMutable(-1), viewerPos: obj6.makeMutable(initialIndex), viewerScrolling: obj7.makeMutable(0), zoomed: obj8.makeMutable(false), swipeSource: obj9.makeMutable(undefined) };
    obj2 = _mod1659;
    obj3 = _mod1659;
    obj4 = _mod1659;
    obj5 = _mod1659;
    obj6 = _mod1659;
    obj7 = _mod1659;
    obj8 = _mod1659;
    obj9 = _mod1659;
    return obj;
  }, items);
  let items1 = [sources, memo, onEndReached, onEndReachedThreshold];
  return onEndReachedThreshold.useMemo(() => {
    let closure_129_2;
    let closure_129_3;
    let closure_129_4;
    let closure_129_5;
    let closure_129_6;
    let zoomed;
    function onSelectedIndexChange() {
      const obj = swipeSource;
      if ("thumbnails" === swipeSource.get()) {
        const MediaViewerAnalytics = sources(onEndReached[2]).MediaViewerAnalytics;
        MediaViewerAnalytics.markActionPerformed(sources(onEndReached[2]).IncrementableMediaViewerActions.THUMBNAIL_SWIPE);
      } else if ("viewer" === obj.get()) {
        const MediaViewerAnalytics3 = sources(onEndReached[2]).MediaViewerAnalytics;
        MediaViewerAnalytics3.markActionPerformed(sources(onEndReached[2]).IncrementableMediaViewerActions.VIEWER_SWIPE);
      }
      const MediaViewerAnalytics2 = sources(onEndReached[2]).MediaViewerAnalytics;
      MediaViewerAnalytics2.markActionPerformed(sources(onEndReached[2]).IncrementableMediaViewerActions.SELECTED_ITEM_CHANGE);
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
      const bound = Math.max(Math.min(width.width * (memo / width.height), closure_2_5), closure_2_6);
      let items = [closure_2_17, React, closure_2_6, , , , ];
      const useDerivedValue = sources(onEndReached[3]).useDerivedValue;
      const tmp5 = sources(onEndReached[3]);
      items[3] = sources(onEndReached[3]).interpolate;
      items[4] = closure_1_5;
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
      const items2 = [closure_2_18, closure_1_6, derivedValue, , , , , , ];
      const useAnimatedStyle = tmp3(tmp4[3]).useAnimatedStyle;
      sources(onEndReached[3]);
      items2[3] = sources(onEndReached[4]).withSpring;
      items2[4] = sources(onEndReached[5]).Reanimated3DefaultSpringConfig;
      items2[5] = memo;
      items2[6] = sources(onEndReached[3]).interpolate;
      items2[7] = closure_1_5;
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
    const selectedIndex = memo.selectedIndex;
    ({ thumbnailsIndex: closure_129_2, thumbnailsScrolling: closure_129_3, thumbnailsAnimateTo: closure_129_4, viewerPos: closure_129_5, viewerScrolling: closure_129_6, zoomed } = memo);
    const swipeSource = memo.swipeSource;
    let obj = {
      index: selectedIndex,
      sources,
      zoomed,
      useThumbnailsProps() {
        let tmp10;
        let tmp11;
        let tmp12;
        let tmp13;
        let tmp14;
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
        let tmp40;
        let tmp41;
        let tmp42;
        let tmp43;
        let tmp44;
        let tmp48;
        let tmp49;
        let tmp50;
        let tmp51;
        let tmp52;
        let tmp53;
        let tmp54;
        let tmp59;
        let tmp60;
        let tmp61;
        let tmp62;
        let tmp63;
        let tmp64;
        let tmp65;
        let tmp66;
        let tmp67;
        let tmp71;
        let tmp72;
        let tmp8;
        let tmp9;
        let useMediaViewerSyncerTsx1;
        let useMediaViewerSyncerTsx2;
        let useMediaViewerSyncerTsx3;
        let useMediaViewerSyncerTsx4;
        let useMediaViewerSyncerTsx5;
        const diff = closure_0.length - 1;
        let obj = sources(onEndReached[3]);
        const animatedRef = obj.useAnimatedRef();
        const obj2 = sources(onEndReached[6]);
        const width = obj2.useMediaViewerDimensions().width;
        const rect = initialIndex(onEndReached[7])();
        const items = [closure_2_8, , , ];
        items[1] = closure_1_3;
        items[2] = 2;
        items[3] = swipeSource;
        [tmp8, tmp9, tmp10, tmp11] = items;
        let obj3 = { onBeginDrag: useMediaViewerSyncerTsx1, onEndDrag: useMediaViewerSyncerTsx2, onScroll: useMediaViewerSyncerTsx3, onMomentumBegin: useMediaViewerSyncerTsx4, onMomentumEnd: useMediaViewerSyncerTsx5 };
        useMediaViewerSyncerTsx1 = function useMediaViewerSyncerTsx1() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined2.set("thumbnails");
        };
        const items1 = [tmp9, tmp10, tmp11];
        useMediaViewerSyncerTsx1.__closure = items1;
        useMediaViewerSyncerTsx1.__workletHash = 3578295959116;
        useMediaViewerSyncerTsx1.__initData = tmp8;
        const items2 = [closure_2_9, tmp6, 2];
        [tmp12, tmp13, tmp14] = items2;
        useMediaViewerSyncerTsx2 = function useMediaViewerSyncerTsx2() {
          const result = _undefined.set(_undefined.get() & ~c1);
        };
        const items3 = [tmp13, tmp14];
        useMediaViewerSyncerTsx2.__closure = items3;
        useMediaViewerSyncerTsx2.__workletHash = 5863096789454;
        useMediaViewerSyncerTsx2.__initData = tmp12;
        const items4 = [closure_2_10, closure_2_7, tmp7, diff, closure_1_2, closure_1_4, selectedIndex, , , , ];
        items4[7] = closure_1_6;
        items4[8] = closure_1_3;
        const useAnimatedScrollHandler = sources(onEndReached[3]).useAnimatedScrollHandler;
        items4[9] = sources(onEndReached[8]).scheduleOnRN;
        items4[10] = onSelectedIndexChange;
        let c8;
        let c9;
        [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29] = items4;
        useMediaViewerSyncerTsx3 = function useMediaViewerSyncerTsx3(contentOffset) {
          const result = contentOffset.contentOffset.x / c0;
          const obj = _undefined;
          if ("thumbnails" === _undefined.get()) {
            const _Math3 = Math;
            const _Math4 = Math;
            const _Math5 = Math;
            const result1 = _undefined2.set(Math.max(0, Math.min(Math.round(result), c2)));
          } else {
            const _Math = Math;
            const _Math2 = Math;
          }
          if (_undefined3.get() >= 0) {
            const value = _undefined2.get();
            const obj3 = _undefined2;
            if (value === _undefined3.get()) {
              const result2 = obj2.set(-1);
              const result3 = _undefined4.set(obj3.get());
            }
          } else {
            const tmp8 = 0 !== _undefined5.get() || 0 !== _undefined6.get();
            let tmp9 = "thumbnails" === obj.get() && tmp8;
            if (tmp9) {
              const value2 = _undefined2.get();
              tmp9 = value2 !== _undefined4.get();
            }
            if (tmp9) {
              const result4 = _undefined4.set(_undefined2.get());
              _undefined7(c9);
            }
          }
        };
        const items5 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29];
        useMediaViewerSyncerTsx3.__closure = items5;
        useMediaViewerSyncerTsx3.__workletHash = 8441412083345;
        useMediaViewerSyncerTsx3.__initData = tmp19;
        const items6 = [closure_2_11, tmp6, 4, tmp7];
        [tmp30, tmp31, tmp32, tmp33] = items6;
        useMediaViewerSyncerTsx4 = function useMediaViewerSyncerTsx4() {
          const result = _undefined.set(_undefined.get() | c1);
          const result1 = _undefined2.set("thumbnails");
        };
        const items7 = [tmp31, tmp32, tmp33];
        useMediaViewerSyncerTsx4.__closure = items7;
        useMediaViewerSyncerTsx4.__workletHash = 5839468219817;
        useMediaViewerSyncerTsx4.__initData = tmp30;
        const items8 = [closure_2_12, tmp6, 4];
        [tmp34, tmp35, tmp36] = items8;
        useMediaViewerSyncerTsx5 = function useMediaViewerSyncerTsx5() {
          const result = _undefined.set(_undefined.get() & ~c1);
        };
        const items9 = [tmp35, tmp36];
        useMediaViewerSyncerTsx5.__closure = items9;
        useMediaViewerSyncerTsx5.__workletHash = 1652224521449;
        useMediaViewerSyncerTsx5.__initData = tmp34;
        const animatedScrollHandler = useAnimatedScrollHandler(obj3);
        const callback = React.useCallback((arg0) => {
          if (!zoomed.get()) {
            const result = closure_1_4.set(arg0);
            const result1 = swipeSource.set("thumbnails");
          }
        }, []);
        const items10 = [closure_2_13, closure_1_4, , , ];
        const useDerivedValue = tmp2(tmp3[3]).useDerivedValue;
        sources(onEndReached[3]);
        items10[2] = sources(onEndReached[3]).scrollTo;
        items10[3] = animatedRef;
        items10[4] = closure_2_7;
        [tmp40, tmp41, tmp42, tmp43, tmp44] = items10;
        function useMediaViewerSyncerTsx6() {
          const value = _undefined.get();
          if (value >= 0) {
            _undefined2(c2, value * c3, 0, true);
          }
        }
        const items11 = [tmp41, tmp42, tmp43, tmp44];
        useMediaViewerSyncerTsx6.__closure = items11;
        useMediaViewerSyncerTsx6.__workletHash = 393427562179;
        useMediaViewerSyncerTsx6.__initData = tmp40;
        const derivedValue = useDerivedValue(useMediaViewerSyncerTsx6);
        const items12 = [closure_2_14, tmp18, closure_1_2, closure_1_5, , , ];
        const useDerivedValue2 = tmp2(tmp3[3]).useDerivedValue;
        sources(onEndReached[3]);
        items12[4] = sources(onEndReached[3]).scrollTo;
        items12[5] = animatedRef;
        items12[6] = closure_2_7;
        [tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54] = items12;
        function useMediaViewerSyncerTsx7() {
          let tmp = 0 !== _undefined.get();
          if (tmp) {
            const value = _undefined2.get();
            tmp = value !== _undefined3.get();
          }
          if (tmp) {
            _undefined4(c4, _undefined3.get() * c5, 0, false);
          }
        }
        const items13 = [tmp49, tmp50, tmp51, tmp52, tmp53, tmp54];
        useMediaViewerSyncerTsx7.__closure = items13;
        useMediaViewerSyncerTsx7.__workletHash = 2484694466982;
        useMediaViewerSyncerTsx7.__initData = tmp48;
        const derivedValue2 = useDerivedValue2(useMediaViewerSyncerTsx7);
        const mapped = arr.map((item, index) => index);
        const mapped1 = arr.map((item) => {
          const obj = closure_1_0(closure_1_2[9]);
          size = obj.flattenSource(item);
          let num = 0;
          if (null != size) {
            const _Math = Math;
            const _Math2 = Math;
            num = (Math.max(Math.min(size.width * (closure_1_4 / size.height), closure_1_5), closure_1_6) - closure_1_6) / 2;
          }
          return num;
        });
        const items14 = [closure_2_15, tmp6, , , , , , , ];
        const useAnimatedStyle = tmp2(tmp3[3]).useAnimatedStyle;
        sources(onEndReached[3]);
        items14[2] = sources(onEndReached[3]).interpolate;
        items14[3] = closure_1_5;
        items14[4] = mapped;
        items14[5] = mapped1;
        items14[6] = closure_1_6;
        items14[7] = sources(onEndReached[4]).withSpring;
        items14[8] = sources(onEndReached[5]).Reanimated3DefaultSpringConfig;
        let c1;
        let c2;
        let c3;
        let c4;
        let c5;
        let c6;
        let c7;
        [tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67] = items14;
        function useMediaViewerSyncerTsx8() {
          let num = 0;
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
        const items15 = [tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67];
        useMediaViewerSyncerTsx8.__closure = items15;
        useMediaViewerSyncerTsx8.__workletHash = 12668615773325;
        useMediaViewerSyncerTsx8.__initData = tmp59;
        const animatedStyle = useAnimatedStyle(useMediaViewerSyncerTsx8);
        const diff1 = (width - tmp15) / 2 - rect.left;
        const diff2 = (width - tmp15) / 2 - rect.right;
        const items16 = [closure_2_16, zoomed];
        let c0;
        [tmp71, tmp72] = items16;
        function useMediaViewerSyncerTsx9() {
          return !_undefined.get();
        }
        const items17 = [tmp72];
        useMediaViewerSyncerTsx9.__closure = items17;
        useMediaViewerSyncerTsx9.__workletHash = 12971898453893;
        useMediaViewerSyncerTsx9.__initData = tmp71;
        const tmp2Result6 = sources(onEndReached[3]);
        const obj4 = { ref: animatedRef, bufferStyle: animatedStyle, headerBufferSize: diff1, footerBufferSize: diff2, scrollEnabled: tmp2Result6.useDerivedValue(useMediaViewerSyncerTsx9), onScroll: animatedScrollHandler, onSelect: callback, useThumbnailStyle, screenWidth: width };
        return obj4;
      },
      usePagerProps() {
        let sharedValue;
        let tmp10;
        let tmp11;
        let tmp12;
        let tmp4;
        let tmp5;
        let tmp6;
        let tmp7;
        let tmp9;
        let tmp = closure_0;
        let obj = closure_0(closure_1_2[6]);
        const width = obj.useMediaViewerDimensions().width;
        let obj2 = closure_0(closure_1_2[3]);
        sharedValue = obj2.useSharedValue(sharedValue.get());
        let items = [closure_1_19, sharedValue];
        [tmp4, tmp5] = items;
        function useMediaViewerSyncerTsx12() {
          return _undefined.get();
        }
        let items1 = [tmp5];
        useMediaViewerSyncerTsx12.__closure = items1;
        useMediaViewerSyncerTsx12.__workletHash = 16320079824126;
        useMediaViewerSyncerTsx12.__initData = tmp4;
        let items2 = [closure_1_20, sharedValue];
        [tmp6, tmp7] = items2;
        function useMediaViewerSyncerTsx13(arg0) {
          return _undefined.set(arg0);
        }
        let items3 = [tmp7];
        useMediaViewerSyncerTsx13.__closure = items3;
        useMediaViewerSyncerTsx13.__workletHash = 16212024556939;
        useMediaViewerSyncerTsx13.__initData = tmp6;
        const obj3 = closure_0(closure_1_2[3]);
        const animatedReaction = obj3.useAnimatedReaction(useMediaViewerSyncerTsx12, useMediaViewerSyncerTsx13);
        let items4 = [closure_1_21, closure_4];
        [tmp9, tmp10] = items4;
        function useMediaViewerSyncerTsx14() {
          return _undefined.get();
        }
        let items5 = [tmp10];
        useMediaViewerSyncerTsx14.__closure = items5;
        useMediaViewerSyncerTsx14.__workletHash = 2804036142520;
        useMediaViewerSyncerTsx14.__initData = tmp9;
        let items6 = [closure_1_22, sharedValue];
        let c0;
        [tmp11, tmp12] = items6;
        function useMediaViewerSyncerTsx15(arg0, arg1) {
          const tmp = null !== arg1 && -1 !== arg0;
          if (tmp) {
            const result = _undefined.set(arg0);
          }
        }
        let items7 = [tmp12];
        useMediaViewerSyncerTsx15.__closure = items7;
        useMediaViewerSyncerTsx15.__workletHash = 7045323632403;
        useMediaViewerSyncerTsx15.__initData = tmp11;
        const tmpResult = tmp(closure_1_2[3]);
        const animatedReaction1 = tmpResult.useAnimatedReaction(useMediaViewerSyncerTsx14, useMediaViewerSyncerTsx15);
        const diff = width.length - 1;
        let closure_2 = diff;
        let items8 = [diff, sharedValue, width];
        const obj4 = {
          onScrollWorklets: React.useMemo(() => {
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
            const items = [closure_3_23, , , , ];
            let tmp = closure_2_6;
            items[1] = closure_2_6;
            items[2] = 2;
            items[3] = swipeSource;
            items[4] = closure_2_4;
            [tmp3, tmp4, tmp5, tmp6, tmp7] = items;
            let obj = { onBeginDrag: useMediaViewerSyncerTsx16, onEndDrag: useMediaViewerSyncerTsx17, onScroll: useMediaViewerSyncerTsx18, onMomentumBegin: useMediaViewerSyncerTsx19, onMomentumEnd: useMediaViewerSyncerTsx20 };
            useMediaViewerSyncerTsx16 = function useMediaViewerSyncerTsx16() {
              const result = closure_1_0.set(closure_1_0.get() | closure_1_1);
              const result1 = closure_1_2.set("viewer");
              const result2 = closure_1_3.set(-1);
            };
            const items1 = [tmp4, tmp5, tmp6, tmp7];
            useMediaViewerSyncerTsx16.__closure = items1;
            useMediaViewerSyncerTsx16.__workletHash = 4195941003452;
            useMediaViewerSyncerTsx16.__initData = tmp3;
            const items2 = [closure_3_24, tmp, 2];
            [tmp8, tmp9, tmp10] = items2;
            useMediaViewerSyncerTsx17 = function useMediaViewerSyncerTsx17() {
              const result = _undefined.set(_undefined.get() & ~c1);
            };
            const items3 = [tmp9, tmp10];
            useMediaViewerSyncerTsx17.__closure = items3;
            useMediaViewerSyncerTsx17.__workletHash = 13199463155903;
            useMediaViewerSyncerTsx17.__initData = tmp8;
            const items4 = [closure_3_25, closure_2_5, width, swipeSource, sources(onEndReached[10]).resolveSelectedIndex, closure_2, sharedValue, selectedIndex, sources(onEndReached[8]).scheduleOnRN, onSelectedIndexChange];
            let c3;
            let c4;
            let c5;
            let c6;
            let c7;
            let c8;
            [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items4;
            useMediaViewerSyncerTsx18 = function useMediaViewerSyncerTsx18(offsetX) {
              const result = _undefined.set(offsetX / c1);
              const tmp = c1;
              if ("viewer" === _undefined2.get()) {
                const obj = { offsetX, pageSize: tmp, maxIndex };
                const tmp5 = _undefined3(obj);
                if (null != tmp5) {
                  const result1 = _undefined4.set(tmp5);
                  const obj2 = _undefined5;
                  if (_undefined5.get() !== tmp5) {
                    const result2 = obj2.set(tmp5);
                    _undefined6(c8);
                  }
                }
              }
            };
            const items5 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20];
            useMediaViewerSyncerTsx18.__closure = items5;
            useMediaViewerSyncerTsx18.__workletHash = 2123802283768;
            useMediaViewerSyncerTsx18.__initData = tmp11;
            const items6 = [closure_3_26, tmp, 4, swipeSource];
            let c2;
            [tmp21, tmp22, tmp23, tmp24] = items6;
            useMediaViewerSyncerTsx19 = function useMediaViewerSyncerTsx19() {
              const result = _undefined.set(_undefined.get() | c1);
              const result1 = _undefined2.set("viewer");
            };
            const items7 = [tmp22, tmp23, tmp24];
            useMediaViewerSyncerTsx19.__closure = items7;
            useMediaViewerSyncerTsx19.__workletHash = 4763744104597;
            useMediaViewerSyncerTsx19.__initData = tmp21;
            const items8 = [closure_3_27, tmp, 4];
            let c0;
            let c1;
            [tmp25, tmp26, tmp27] = items8;
            useMediaViewerSyncerTsx20 = function useMediaViewerSyncerTsx20() {
              const result = _undefined.set(_undefined.get() & ~c1);
            };
            const items9 = [tmp26, tmp27];
            useMediaViewerSyncerTsx20.__closure = items9;
            useMediaViewerSyncerTsx20.__workletHash = 14512240995099;
            useMediaViewerSyncerTsx20.__initData = tmp25;
            return obj;
          }, items8),
          pagerIndex: sharedValue
        };
        return obj4;
      },
      onEndReached,
      onEndReachedThreshold
    };
    return obj;
  }, items1);
}
