// Module ID: 20495
// Function ID: 20496
// Name: ProximitySensorManager
// Dependencies: [5066, 5796, 5428, 5446, 20496, 5447, 1381, 7587, 2]

// Module 20495 (ProximitySensorManager)
import VoiceCallTypes from "VoiceCallTypes" /* 5447 */;
import react_nativeDefault from "react-native" /* 20496 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5066 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5796 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5428 */;
import AudioRouteStore from "AudioRouteStore" /* 5446 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7587 */;
import size from "module_2" /* 2 */;

let map;

let tmp7;
const PlatformUtils = tmp7(1381);
function handleChange() {
  const currentRouteType = AudioRouteStore.getCurrentRouteType();
  const isConnectedResult = RTCConnectionStore.isConnected();
  const tmp3 = null != EmbeddedActivitiesStore.getCurrentEmbeddedActivity();
  const tmp4 = ApplicationStreamingStore.getAllActiveStreams().length > 0;
  const setProximityMonitoringEnabled = react_nativeDefault.setProximityMonitoringEnabled;
  react_nativeDefault;
  let tmp8 = currentRouteType === VoiceCallTypes.RouteTypes.RECEIVER && isConnectedResult;
  if (tmp8) {
    const tmp7Result = PlatformUtils;
    let isIOSResult = tmp7Result.isIOS();
    if (!isIOSResult) {
      isIOSResult = !tmp3 && !tmp4;
    }
    tmp8 = isIOSResult;
  }
  const result = setProximityMonitoringEnabled(tmp8);
}
class ProximitySensorManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    map = new Map();
    const result = map.set(AudioRouteStore, handleChange);
    applyArgumentsResult.stores = result.set(RTCConnectionStore, handleChange);
    return applyArgumentsResult;
  }
}
const proximitySensorManager = new ProximitySensorManager();
let result = size.fileFinishedImporting("modules/voice_calls/native/ProximitySensorManager.tsx");

export default proximitySensorManager;
