// Module ID: 20384
// Function ID: 20385
// Name: VoicePanelSecondaryPIPContent
// Dependencies: [19, 5166, 5506, 5167, 5509, 5507, 12423, 21, 5315, 11778, 11789, 504, 5237, 1661, 13280, 11925, 20248, 12562, 12566, 14463, 2]
// Exports: default

// Module 20384 (VoicePanelSecondaryPIPContent)
import Fragment from "Fragment" /* 21 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5509 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 11778 */;
import Constants from "Constants" /* 12423 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13280 */;
import react from "react" /* 19 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5166 */;
import FramesStore from "FramesStore" /* 5506 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import FramesConstants from "FramesConstants" /* 5507 */;
import createStyles from "createStyles" /* 5315 */;
import size_mod from "module_2" /* 2 */;

let pipOrientationLockState;

let c10;
let c9;
let metroImportAll;
let tmp;
const _modDef1661 = tmp(1661);
const isVoiceEmbeddedActivityDefault = tmp(11925);
const FrameRenderTargetDefault = tmp(12562);
const EmbeddedActivityViewDefault = tmp(14463);
const getActivityContainerPIPStylesSpecDefault = tmp(20248);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
({ asLaunched: metroImportAll, FrameLayoutModes: c9, getPipOrientationLockStateForFrame: c10 } = FramesConstants);
const ActivityLayoutMode = Constants.ActivityLayoutMode;
const jsx = Fragment.jsx;
let closure_13 = createStyles.createStyles({ activityContainer: { flex: 1 }, wrapper: { position: "absolute", left: "50%", top: "50%" } });
let closure_14 = { code: "(function VoicePanelSecondaryPIPContentTsx1(){let[workletPipStateScale,workletPipStateWidth,workletPipStateHeight,roundToNearestPixel]=this.__closure;const scale=workletPipStateScale.get();const width=workletPipStateWidth*scale;const height=workletPipStateHeight*scale;return{width:width,height:height,marginLeft:roundToNearestPixel(width/2)*-1,marginTop:roundToNearestPixel(height/2)*-1};})" };
let closure_15 = { code: "(function VoicePanelSecondaryPIPContentTsx2(){let[workletPipStateScale,getActivityContainerPipStylesSpec,workletPipStateWidth,workletPipStateHeight,activePipOrientationLockState,windowDimensions]=this.__closure;const scale=workletPipStateScale.get();const{width:width,height:height,shouldVerticallyCenter:shouldVerticallyCenter,shouldHorizontallyCenter:shouldHorizontallyCenter,marginLeft:marginLeft,marginTop:marginTop}=getActivityContainerPipStylesSpec({pipWidth:workletPipStateWidth*scale,pipHeight:workletPipStateHeight*scale,pipOrientationLockState:activePipOrientationLockState,isLandscape:windowDimensions.get().landscape});return{width:width,height:height,left:shouldHorizontallyCenter?'50%':'0%',top:shouldVerticallyCenter?'50%':'0%',marginLeft:marginLeft,marginTop:marginTop};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelSecondaryPIPContent.tsx");

export default function VoicePanelSecondaryPIPContent() {
  let connectedEmbeddedActivity;
  let connectedEmbeddedActivityChannelId;
  let framePanelMode;
  let framePipOrientationLockState;
  let height;
  let items7;
  let items8;
  let mainFrame;
  let mainFrameId;
  let obj8;
  let panelMode;
  let scale;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp30Result2;
  let width;
  let tmp = importDefault;
  const windowDimensions = react.useContext(VoicePanelStateContextDefault).windowDimensions;
  let obj = connectedEmbeddedActivityChannelId(11789);
  const pIPState = obj.usePIPState();
  const tmp5 = closure_13();
  let obj2 = connectedEmbeddedActivityChannelId(504);
  const items = [EmbeddedActivitiesStore];
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let obj3;
    let pipOrientationLockStateForApp;
    const connectedActivityLocation = pipOrientationLockState.getConnectedActivityLocation();
    const selfEmbeddedActivityForLocation = pipOrientationLockState.getSelfEmbeddedActivityForLocation(connectedActivityLocation);
    let applicationId;
    if (selfEmbeddedActivityForLocation != null) {
      applicationId = selfEmbeddedActivityForLocation.applicationId;
    }
    const obj2 = { connectedEmbeddedActivityChannelId: obj3.getEmbeddedActivityLocationChannelId(connectedActivityLocation), connectedEmbeddedActivity: selfEmbeddedActivityForLocation, pipOrientationLockState: pipOrientationLockStateForApp, panelMode: pipOrientationLockState.getActivityPanelMode() };
    pipOrientationLockStateForApp = undefined;
    obj3 = connectedEmbeddedActivityChannelId(dependencyMap[12]);
    if (null != applicationId) {
      pipOrientationLockStateForApp = obj.getPipOrientationLockStateForApp(applicationId);
    }
    return obj2;
  });
  connectedEmbeddedActivityChannelId = stateFromStoresObject.connectedEmbeddedActivityChannelId;
  ({ pipOrientationLockState, connectedEmbeddedActivity, panelMode } = stateFromStoresObject);
  let obj3 = connectedEmbeddedActivityChannelId(504);
  const items1 = [FramesStore];
  const stateFromStoresObject1 = obj3.useStateFromStoresObject(items1, () => {
    let activityPanelMode;
    const tmp = closure_1_8(mainFrame.getMainFrame());
    let id;
    if (tmp != null) {
      id = tmp.id;
    }
    const obj = { mainFrameId: id, framePanelMode: activityPanelMode, framePipOrientationLockState: closure_1_10(tmp) };
    activityPanelMode = undefined;
    if (tmp != null) {
      activityPanelMode = tmp.data.activityPanelMode;
    }
    if (activityPanelMode == null) {
      activityPanelMode = constants.DISCONNECTED;
    }
    return obj;
  });
  ({ mainFrameId, framePanelMode, framePipOrientationLockState } = stateFromStoresObject1);
  const items2 = [ChannelStore];
  ({ height, scale, width } = pIPState);
  const obj4 = connectedEmbeddedActivityChannelId(504);
  const stateFromStores = obj4.useStateFromStores(items2, () => ChannelStore.getChannel(connectedEmbeddedActivityChannelId));
  const items3 = [closure_14, scale, width, height, ];
  const useAnimatedStyle = connectedEmbeddedActivityChannelId(1661).useAnimatedStyle;
  connectedEmbeddedActivityChannelId(1661);
  items3[4] = roundToNearestPixelDefault;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp10, tmp11, tmp12, tmp13, tmp14] = items3;
  class VoicePanelSecondaryPIPContentTsx1 {
    constructor() {
      const value = _undefined.get();
      const result = c1 * value;
      const result1 = c2 * value;
      size = { width: result, height: result1, marginLeft: -1 * _undefined2(result / 2), marginTop: -1 * _undefined2(result1 / 2) };
      return size;
    }
  }
  const items4 = [tmp11, tmp12, tmp13, tmp14];
  VoicePanelSecondaryPIPContentTsx1.__closure = items4;
  VoicePanelSecondaryPIPContentTsx1.__workletHash = 9636054353245;
  VoicePanelSecondaryPIPContentTsx1.__initData = tmp10;
  let tmp16 = null != connectedEmbeddedActivity;
  const animatedStyle = useAnimatedStyle(VoicePanelSecondaryPIPContentTsx1);
  if (tmp16) {
    tmp16 = !isVoiceEmbeddedActivityDefault(connectedEmbeddedActivityChannelId);
  }
  if (tmp16) {
    tmp16 = panelMode === ActivityPanelModes.PIP;
  }
  if (null != mainFrameId && framePanelMode === ActivityPanelModes.PIP) {
    pipOrientationLockState = framePipOrientationLockState;
  }
  connectedEmbeddedActivityChannelId(1661);
  const items5 = [closure_15, scale, getActivityContainerPIPStylesSpecDefault, width, height, pipOrientationLockState, windowDimensions];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  let c4;
  let c5;
  [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items5;
  class VoicePanelSecondaryPIPContentTsx2 {
    constructor() {
      let str;
      let str2;
      const value = _undefined.get();
      const obj = { pipWidth: c2 * value, pipHeight: c3 * value, pipOrientationLockState, isLandscape: _undefined3.get().landscape };
      size = _undefined2(obj);
      const size1 = { width: size.width, height: size.height, left: str2, top: str, marginLeft: null, marginTop: null };
      str = "0%";
      str2 = "0%";
      const shouldVerticallyCenter = size.shouldVerticallyCenter;
      if (size.shouldHorizontallyCenter) {
        str2 = "50%";
      }
      if (shouldVerticallyCenter) {
        str = "50%";
      }
      ({ marginLeft: obj2.marginLeft, marginTop: obj2.marginTop } = size);
      return size1;
    }
  }
  const items6 = [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
  VoicePanelSecondaryPIPContentTsx2.__closure = items6;
  VoicePanelSecondaryPIPContentTsx2.__workletHash = 8463173698796;
  VoicePanelSecondaryPIPContentTsx2.__initData = tmp21;
  if (tmp16) {
    const obj5 = { style: items7, pointerEvents: "none", children: null };
    items7 = [tmp5.wrapper, animatedStyle];
    const View = _modDef1661.View;
    const obj6 = { style: items8, children: null };
    items8 = [tmp5.activityContainer, tmp28];
    if (null != mainFrameId && framePanelMode === ActivityPanelModes.PIP) {
      let tmp30Result;
      if (null != mainFrameId) {
        const obj7 = { frameId: mainFrameId, level: connectedEmbeddedActivityChannelId(12566).FrameStackLevel.AboveAppContent, presentation: obj8 };
        obj8 = { layoutMode: constants.PIP };
        const tmpResult = FrameRenderTargetDefault;
        tmp30Result = tmp30(tmpResult, obj7);
      }
      obj6.children = tmp30Result;
      obj5.children = <tmp31 {...obj6} />;
      tmp30Result2 = tmp30(View, obj5);
    }
    const obj9 = { channel: stateFromStores, layoutMode: ActivityLayoutMode.PIP };
    tmp30Result = tmp30(EmbeddedActivityViewDefault, obj9);
  } else {
    tmp30Result2 = null;
  }
  return tmp30Result2;
};
