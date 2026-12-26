// Module ID: 20434
// Function ID: 20435
// Name: getActivityContainerPIPStylesSpec
// Dependencies: [5582, 2154, 13547, 2]
// Exports: default

// Module 20434 (getActivityContainerPIPStylesSpec)
import EmbeddedActivityOrientationLockState from "EmbeddedActivityOrientationLockState" /* 2154 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import roundToNearestPixelDefault from "roundToNearestPixel" /* 13547 */;
import size from "module_2" /* 2 */;

let tmp2;
let tmp3;
let tmp4;
let tmp5;
let tmp6;
const LANDSCAPE_ACTIVITY_ASPECT_RATIO = ActivityPanelConstants.LANDSCAPE_ACTIVITY_ASPECT_RATIO;
const items = [{ code: "(function getActivityContainerPipStylesSpec_getActivityContainerPIPStylesSpecTsx1({pipWidth:pipWidth,pipHeight:pipHeight,pipOrientationLockState:pipOrientationLockState,isLandscape:isLandscape}){let[ORIENTATION_LOCK_UNLOCKED,ORIENTATION_LOCK_PORTRAIT,LANDSCAPE_ACTIVITY_ASPECT_RATIO,roundToNearestPixel]=this.__closure;const nonNullPipOrientationLockState=pipOrientationLockState!==null&&pipOrientationLockState!==void 0?pipOrientationLockState:ORIENTATION_LOCK_UNLOCKED;const shouldUsePortraitAspectRatio=nonNullPipOrientationLockState===ORIENTATION_LOCK_PORTRAIT||nonNullPipOrientationLockState===ORIENTATION_LOCK_UNLOCKED&&!isLandscape;let width=pipWidth;let height=pipHeight;let shouldHorizontallyCenter=false;let shouldVerticallyCenter=false;let marginLeft=0;let marginTop=0;if(shouldUsePortraitAspectRatio){width=pipWidth;height=width*LANDSCAPE_ACTIVITY_ASPECT_RATIO;shouldVerticallyCenter=true;marginTop=roundToNearestPixel(height/2)*-1;}else{height=pipHeight;width=height*LANDSCAPE_ACTIVITY_ASPECT_RATIO;shouldHorizontallyCenter=true;marginLeft=roundToNearestPixel(width/2)*-1;}return{width:width,height:height,shouldHorizontallyCenter:shouldHorizontallyCenter,shouldVerticallyCenter:shouldVerticallyCenter,marginLeft:marginLeft,marginTop:marginTop};})" }, , , , ];
const PORTRAIT = EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.PORTRAIT;
items[1] = EmbeddedActivityOrientationLockState.EmbeddedActivityOrientationLockState.UNLOCKED;
items[2] = PORTRAIT;
items[3] = LANDSCAPE_ACTIVITY_ASPECT_RATIO;
items[4] = roundToNearestPixelDefault;
let c0;
let c1;
let c2;
let c3;
[tmp2, tmp3, tmp4, tmp5, tmp6] = items;
function getActivityContainerPipStylesSpec(isLandscape) {
  let height;
  let marginLeft;
  let marginTop;
  let pipHeight;
  let pipOrientationLockState;
  let pipWidth;
  let shouldHorizontallyCenter;
  let shouldVerticallyCenter;
  let width;
  ({ pipWidth, pipHeight, pipOrientationLockState } = isLandscape);
  isLandscape = isLandscape.isLandscape;
  if (pipOrientationLockState == null) {
    pipOrientationLockState = c0;
  }
  if (pipOrientationLockState === c1) {
    const result = pipWidth * c2;
    marginTop = -1 * _undefined(result / 2);
    marginLeft = 0;
    shouldVerticallyCenter = true;
    shouldHorizontallyCenter = false;
    height = result;
    width = pipWidth;
  } else {
    width = height * c2;
    marginLeft = -1 * _undefined(width / 2);
    marginTop = 0;
    shouldVerticallyCenter = false;
    shouldHorizontallyCenter = true;
  }
  return { width, height, shouldHorizontallyCenter, shouldVerticallyCenter, marginLeft, marginTop };
}
const items1 = [tmp3, tmp4, tmp5, tmp6];
getActivityContainerPipStylesSpec.__closure = items1;
getActivityContainerPipStylesSpec.__workletHash = 1160356724306;
getActivityContainerPipStylesSpec.__initData = tmp2;
let result = size.fileFinishedImporting("modules/activities/panel/native/pip/getActivityContainerPIPStylesSpec.tsx");

export default getActivityContainerPipStylesSpec;
