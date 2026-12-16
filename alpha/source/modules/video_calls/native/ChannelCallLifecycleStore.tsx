// Module ID: 10022
// Function ID: 10023
// Name: ChannelCallLifecycleStore
// Dependencies: [5214, 10003, 9059, 1347, 504, 572, 2]

// Module 10022 (ChannelCallLifecycleStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import _modDef1347 from "module_1347" /* 1347 */;
import DeviceOrientation from "DeviceOrientation" /* 9059 */;
import ChannelCallConstants from "ChannelCallConstants" /* 10003 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import size_mod from "module_2" /* 2 */;

let voiceChannelId;

const VoiceCallOverlayType = ChannelCallConstants.VoiceCallOverlayType;
let c4 = false;
let c5 = false;
let c6 = false;
let visible = false;
let obj = {};
let size = { x: "t", y: "String", width: "unicodeVersion", height: "fork", screenOrientation: DeviceOrientation.OrientationType.PORTRAIT, hasUserInteractedSinceOrientationChange: "<string:171798692>", isInitialized: "<string:1069589463>", isVisible: "shouldFetchPreview" };
const VOICE_CONTROLS_TOGGLE_BUTTON = VoiceCallOverlayType.VOICE_CONTROLS_TOGGLE_BUTTON;
obj[VOICE_CONTROLS_TOGGLE_BUTTON] = size;
const size1 = { x: "t", y: "String", width: "unicodeVersion", height: "fork", screenOrientation: DeviceOrientation.OrientationType.PORTRAIT, hasUserInteractedSinceOrientationChange: "<string:171798692>", isInitialized: "<string:1069589463>", isVisible: "shouldFetchPreview" };
const CAMERA_PREVIEW_PICTURE_IN_PICTURE = VoiceCallOverlayType.CAMERA_PREVIEW_PICTURE_IN_PICTURE;
obj[CAMERA_PREVIEW_PICTURE_IN_PICTURE] = size1;
let c10 = true;
const Store = get_initializedDefault.Store;
class ChannelCallLifecycleStore extends Store {
  initialize() {
    this.waitFor(SelectedChannelStore);
  }
  shouldReactToSeriousThermalStateWhenActivityFocused() {
    return c4;
  }
  consumedRequestToRespondToSeriousThermalState() {
    return c5;
  }
  disregardSeriousThermalState() {
    return c6;
  }
  isReactingToThermalState() {
    return c5 && !c6;
  }
  getShowActivitiesDebugOverlay() {
    return visible;
  }
  getVoiceCallOverlayLayoutStates() {
    return obj;
  }
  isPipEnabledWhileFocusedOnActivityOrStream() {
    return c10;
  }
}
const prototype = ChannelCallLifecycleStore.prototype;
ChannelCallLifecycleStore.displayName = "ChannelCallLifecycleStore";
const obj2 = {
  VOICE_CHANNEL_SELECT: function handleVoiceChannelSelect(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      voiceChannelId = SelectedChannelStore.getVoiceChannelId();
      if (voiceChannelId !== voiceChannelId) {
        c4 = false;
        c5 = false;
        visible = false;
        c6 = false;
      }
    }
  },
  EMBEDDED_ACTIVITY_REQUEST_RESPOND_TO_SERIOUS_THERMAL_STATE: function handleRequestRespondToSeriousThermalState(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c4 = true;
    }
  },
  EMBEDDED_ACTIVITY_CONSUME_RESPOND_TO_SERIOUS_THERMAL_STATE_REQUEST: function handleConsumeReactToSeriousThermalStateRequest(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c5 = true;
    }
  },
  EMBEDDED_ACTIVITY_DISREGARD_SERIOUS_THERMAL_STATE: function handleDisregardSeriousThermalState(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c6 = true;
    }
  },
  EMBEDDED_ACTIVITY_SET_DEBUG_OVERLAY_VISIBILITY: function handleSetDebugOverlayVisibility(visible) {
    visible = visible.visible;
  },
  VOICE_CALL_OVERLAY_LAYOUT_STATE_UPDATE: function handleVoiceCallOverlayLayoutStateUpdate(arg0) {
    let voiceCallOverlayLayoutState;
    let voiceCallOverlayType;
    obj = {};
    ({ voiceCallOverlayType, voiceCallOverlayLayoutState } = arg0);
    const merged = Object.assign(obj);
    obj[voiceCallOverlayType] = voiceCallOverlayLayoutState;
  },
  VOICE_CALL_SET_PIP_ENABLED_FOR_ACTIVITY_OR_STREAM: function handleSetPipEnabledForActivityOrStream(pipEnabledWhileFocusedOnActivityOrStream) {
    c10 = pipEnabledWhileFocusedOnActivityOrStream.pipEnabledWhileFocusedOnActivityOrStream;
  },
  EMBEDDED_ACTIVITY_OPEN: function handleEmbeddedActivityOpen(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c10 = true;
    }
  },
  STREAM_WATCH: function handleStreamWatch(arg0) {
    if (arg0 == null) {
      throw new TypeError("Cannot destructure 'undefined' or 'null'.");
    } else {
      c10 = true;
    }
  }
};
const channelCallLifecycleStore = new ChannelCallLifecycleStore(DispatcherDefault, obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/video_calls/native/ChannelCallLifecycleStore.tsx");

export default channelCallLifecycleStore;
