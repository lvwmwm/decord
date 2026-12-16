// Module ID: 15587
// Function ID: 15588
// Name: ActionSheetPresenter
// Dependencies: [32, 19, 17, 5741, 1071, 21, 5838, 1267, 5740, 5825, 7726, 5810, 504, 13519, 5758, 2]
// Exports: ActionSheetPresenter

// Module 15587 (ActionSheetPresenter)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5741 */;
import size from "module_2" /* 2 */;

let dependencyMap, set;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const StyleSheet = react_native.StyleSheet;
const NOOP = Constants.NOOP;
let jsx = Fragment.jsx;
function TrackedWrapperInner(sheetKey) {
  let closure_2;
  let content;
  let impressionName;
  let impressionProperties;
  let ref;
  let ref2;
  let ref3;
  let transitionState;
  let zIndex;
  sheetKey = sheetKey.sheetKey;
  transitionState = undefined;
  dependencyMap = undefined;
  react = undefined;
  ({ content, impressionName, impressionProperties, zIndex, ref } = sheetKey);
  [transitionState, dependencyMap] = react.useState("visible");
  const useRef = react.useRef;
  set = new Set();
  _slicedToArray = useRef(set);
  react = react.useRef(false);
  let closure_5 = react.useRef(false);
  const callback = react.useCallback(() => {
    ref2.current = true;
    const current = ref.current;
    for (const item10008 of current) {
      let item10008Result = item10008();
      continue;
    }
    const current2 = ref.current;
    current2.clear();
  }, []);
  const callback1 = react.useCallback(function() {
    let resolveResult;
    if (ref2.current) {
      resolveResult = _Promise.resolve();
    } else {
      const self = this;
      const self2 = this;
      resolveResult = new _Promise((arg0) => {
        const current = ref.current;
        return current.add(arg0);
      });
    }
    return resolveResult;
  }, []);
  const items = [callback];
  const effect = react.useEffect(() => {
    ref2.current = false;
    return callback;
  }, items);
  jsx = react.useRef(callback1);
  const callback2 = react.useCallback((current) => {
    ref3.current = current;
  }, []);
  const ref4 = react.useRef(callback1);
  const callback3 = react.useCallback(() => {
    ref4.current();
  }, []);
  let obj = { type: sheetKey(1267).ImpressionTypes.HALFSHEET, name: impressionName, properties: impressionProperties };
  const tmp9 = transitionState(5838);
  tmp9(obj);
  const items1 = [callback];
  const imperativeHandle = react.useImperativeHandle(ref, () => ({
    componentDidEnter() {
      const tmp = ref;
      if (ref.current) {
        callback();
      }
      tmp.current = false;
      ref2.current = false;
      closure_1_2("visible");
    },
    componentWillLeave(current) {
      ref.current = true;
      closure_1_2("exiting");
      ref4.current = current;
    },
    componentDidLeave() {
      callback();
      closure_1_2("exited");
      ref4.current = callback1;
    }
  }), items1);
  const items2 = [sheetKey];
  const callback4 = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.hideActionSheet(sheetKey);
  }, items2);
  const items3 = [transitionState, callback4, callback1, callback3, callback2];
  const items4 = [callback4];
  const memo = react.useMemo(() => ({ transitionState, close: callback4, waitForClose: callback1, onLeave: callback3, registerDismissHandler: callback2 }), items3);
  const callback5 = react.useCallback(() => {
    const current = ref3.current;
    if (current != null) {
      current();
    }
    callback4();
    return true;
  }, items4);
  transitionState(5825)(callback5);
  const Provider = transitionState(7726).Provider;
  return <Provider value={memo}>{null}</Provider>;
}
let result = size.fileFinishedImporting("design/components/Sheet/native/ActionSheetPresenter.native.tsx");

export function ActionSheetPresenter(appEntryKey) {
  let stack;
  appEntryKey = appEntryKey.appEntryKey;
  const items = [appEntryKey];
  const effect = react.useEffect(() => () => {
    const obj = ActionSheetActionCreatorsDefault;
    const result = obj.resetActionSheetsForAppEntryKey(appEntryKey);
  }, items);
  let obj = appEntryKey(504);
  const items1 = [ActionSheetStore];
  const stateFromStoresArray = obj.useStateFromStoresArray(items1, () => stack.getStack(), []);
  const found = stateFromStoresArray.filter((appEntryKey) => appEntryKey.appEntryKey === appEntryKey);
  const mapped = found.map((content) => <TrackedWrapperInner key={arg0.key} sheetKey={arg0.key} content={arg0.content} impressionName={arg0.impressionName} impressionProperties={arg0.impressionProperties} zIndex={arg0.zIndex} />);
  const TransitionGroup = appEntryKey(13519).TransitionGroup;
  return <TransitionGroup style={StyleSheet.absoluteFill} component={appEntryKey(5758).TransitionGroupOverlayView}>{mapped}</TransitionGroup>;
}
