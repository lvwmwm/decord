// Module ID: 19934
// Function ID: 19935
// Name: ConjureDebugScene
// Dependencies: [32, 19, 17, 8052, 8053, 21, 5398, 575, 1114, 4499, 1509, 1637, 19617, 9481, 504, 15692, 19599, 19935, 7869, 19949, 6117, 6135, 19948, 9482, 19950, 19956, 19959, 2]
// Exports: default

// Module 19934 (ConjureDebugScene)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import CopyIcon from "CopyIcon" /* 6135 */;
import ClipboardUtils from "ClipboardUtils" /* 7869 */;
import conjureDebugConnection from "conjureDebugConnection" /* 15692 */;
import conjureTraceRequests2 from "conjureTraceRequests" /* 19599 */;
import ConjureDebugSnapshot from "ConjureDebugSnapshot" /* 19949 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8052 */;
import ConjureDebugStore from "ConjureDebugStore" /* 8053 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let unpackModuleId;
let react = react_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ openConjureBuilder: metroImportDefault, subscribeDebugBacklog: metroImportAll } = ConjureConnectionStore);
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { scene: obj2, tabs: obj3, content: { flex: 1 }, report: obj4 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8, paddingBottom: nativeDefault.space.PX_12 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_16 };
let closure_12 = createStyles(obj);
let result = size.fileFinishedImporting("modules/conjure/debug/native/ConjureDebugScene.tsx");

export default function ConjureDebugScene(projectId) {
  let c4;
  let items13;
  let items14;
  let tmp22Result;
  let tmp22Result2;
  let tmp7;
  projectId = projectId.projectId;
  let conjureTraceTabEnabled;
  react = undefined;
  let tmp = closure_12();
  let tmp2 = conjureTraceTabEnabled;
  let obj = projectId(conjureTraceTabEnabled[10]);
  navigation = obj.useNavigation();
  let tmp4 = navigation;
  const bottom = navigation(conjureTraceTabEnabled[11])().bottom;
  let obj2 = projectId(conjureTraceTabEnabled[12]);
  conjureTraceTabEnabled = obj2.useConjureTraceTabEnabled();
  const items = [conjureTraceTabEnabled];
  const memo = react.useMemo(() => conjureTraceTabEnabled ? ["logs", "worker", "agent", "trace"] : ["logs", "worker", "agent"], items);
  [tmp7, c4] = memo(react.useState("logs"), 2);
  const tmp6 = memo(react.useState("logs"), 2);
  const obj3 = projectId(conjureTraceTabEnabled[13]);
  const obj4 = {
    pageWidth: 0,
    items: memo.map((id) => {
      let stringResult;
      const obj = { id, label: stringResult, page: null };
      if ("worker" === id) {
        const intl4 = projectId(conjureTraceTabEnabled[8]).intl;
        stringResult = intl4.string(navigation(conjureTraceTabEnabled[9])["50D0FZ"]);
      } else if ("agent" === id) {
        const intl3 = projectId(conjureTraceTabEnabled[8]).intl;
        stringResult = intl3.string(navigation(conjureTraceTabEnabled[9]).UkbTK1);
      } else if ("trace" === id) {
        const intl2 = projectId(conjureTraceTabEnabled[8]).intl;
        stringResult = intl2.string(navigation(conjureTraceTabEnabled[9]).O6nNjP);
      } else {
        const intl = projectId(conjureTraceTabEnabled[8]).intl;
        stringResult = intl.string(navigation(conjureTraceTabEnabled[9])["+VRYCm"]);
      }
      return obj;
    }),
    onSetActiveIndex(arg0) {
      let str = memo[arg0];
      const tmp = c4;
      if (str == null) {
        str = "logs";
      }
      return tmp(str);
    }
  };
  const segmentedControlState = obj3.useSegmentedControlState(obj4);
  const items1 = [ConjureDebugStore];
  const items2 = [projectId];
  const obj5 = projectId(conjureTraceTabEnabled[14]);
  const stateFromStores = obj5.useStateFromStores(items1, () => ConjureDebugStore.getStatus(projectId), items2);
  const items3 = [ConjureDebugStore];
  const items4 = [projectId];
  const obj6 = projectId(conjureTraceTabEnabled[14]);
  const stateFromStores1 = obj6.useStateFromStores(items3, () => ConjureDebugStore.getFetchState(projectId), items4);
  const items5 = [projectId];
  const onRefresh = react.useCallback(() => {
    const obj = conjureDebugConnection;
    const debugStatus = obj.requestDebugStatus(projectId);
    const obj2 = conjureDebugConnection;
    const conjureDebugGitInfo = obj2.requestConjureDebugGitInfo(projectId);
  }, items5);
  const items6 = [onRefresh];
  const effect = react.useEffect(() => callback(), items6);
  const items7 = [projectId];
  const effect1 = react.useEffect(() => metroImportAll(projectId), items7);
  const items8 = [projectId];
  const effect2 = react.useEffect(() => metroImportDefault(projectId), items8);
  const setActiveIndex = segmentedControlState.setActiveIndex;
  const items9 = [projectId, setActiveIndex, conjureTraceTabEnabled, memo];
  const callback1 = react.useCallback(() => {
    const tmp = conjureTraceTabEnabled;
    if (tmp) {
      const obj = conjureTraceRequests2;
      const result = obj.takeConjureTraceRequest(projectId);
      const tmp2 = require;
      const tmp4 = projectId;
      if (null != result) {
        setActiveIndex(memo.indexOf("trace"), false);
        const tmp2Result = tmp2(19935);
        tmp2Result.openPerfTrace(tmp4, result);
      }
    }
  }, items9);
  const items10 = [callback1];
  const effect3 = react.useEffect(() => callback1(), items10);
  const obj7 = projectId(conjureTraceTabEnabled[16]);
  const conjureTraceRequests = obj7.useConjureTraceRequests(projectId, callback1);
  const items11 = [projectId];
  const callback2 = react.useCallback(() => {
    let intl;
    const copy = ClipboardUtils.copy;
    ClipboardUtils;
    const obj = ConjureDebugSnapshot;
    copy(obj.conjureDebugSnapshot(projectId));
    const obj2 = { text: intl.string(_modDef4499.wI6fhl), icon: CopyIcon.CopyIcon };
    const open = ToastActionCreatorsDefault.open;
    ToastActionCreatorsDefault;
    intl = intl5.intl;
    open("CONJURE_DEBUG_COPIED", obj2);
  }, items11);
  const items12 = [callback2, navigation];
  const effect4 = react.useEffect(() => {
    let onPress;
    let obj = {
      headerRight() {
        let intl;
        const obj = { IconComponent: projectId(conjureTraceTabEnabled[21]).CopyIcon, onPress, accessibilityLabel: intl.string(navigation(conjureTraceTabEnabled[9]).TkHqy2) };
        const tmp = navigation(conjureTraceTabEnabled[22]);
        intl = projectId(conjureTraceTabEnabled[8]).intl;
        return closure_2_10(tmp, obj);
      }
    };
    navigation.setOptions(obj);
  }, items12);
  const obj8 = { style: tmp.scene, children: items13 };
  items13 = [, ];
  const obj9 = { style: tmp.tabs, children: closure_10(projectId(conjureTraceTabEnabled[23]).SegmentedControl, { state: segmentedControlState }) };
  items13[0] = closure_10(setActiveIndex, obj9);
  const obj10 = { style: tmp.content, children: tmp22Result };
  const tmp20 = closure_11;
  if ("logs" === tmp7) {
    const obj11 = { projectId };
    tmp22Result = tmp22(tmp4(tmp2[24]), obj11);
  } else {
    if ("trace" === tmp7) {
      if (conjureTraceTabEnabled) {
        const obj12 = { projectId };
        tmp22Result = tmp22(tmp4(tmp2[17]), obj12);
      }
    }
    const obj13 = { contentContainerStyle: items14, children: tmp22Result2 };
    items14 = [tmp.report, ];
    items14[1] = { paddingBottom: tmp4(tmp2[7]).space.PX_16 + bottom };
    let str = "worker";
    const obj14 = { paddingBottom: tmp4(tmp2[7]).space.PX_16 + bottom };
    const tmp23 = onRefresh;
    if ("worker" === tmp7) {
      const obj15 = { status: stateFromStores, fetchState: stateFromStores1, onRefresh };
      tmp22Result2 = tmp22(tmp4(tmp2[25]), obj15);
    } else {
      const obj16 = { projectId, status: stateFromStores, fetchState: stateFromStores1, onRefresh };
      tmp22Result2 = tmp22(tmp4(tmp2[26]), obj16);
    }
    tmp22Result = tmp22(tmp23, obj13, tmp7);
  }
  items13[1] = closure_10(setActiveIndex, obj10);
  return tmp20(setActiveIndex, obj8);
};
