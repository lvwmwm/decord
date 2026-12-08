// Module ID: 20844
// Function ID: 20845
// Name: AVErrorContext
// Dependencies: [2136, 5399, 5092, 5767, 5422, 5772, 5558, 2]
// Exports: getStreamErrorContext, getVoiceChannelErrorContext

// Module 20844 (AVErrorContext)
import BaseConnectionEvent from "BaseConnectionEvent" /* 5422 */;
import sanitizeAudioDeviceHardwareIdDefault from "sanitizeAudioDeviceHardwareId" /* 5558 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5772 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5399 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5092 */;
import StreamRTCConnectionStore from "StreamRTCConnectionStore" /* 5767 */;
import size from "module_2" /* 2 */;

function getCommonErrorContext() {
  let hardwareId;
  let hardwareId1;
  let name1;
  let name2;
  let tmp11;
  let tmp9Result;
  const inputDevices = MediaEngineStore.getInputDevices();
  const tmp2 = inputDevices[MediaEngineStore.getInputDeviceId(MediaEngineStore)];
  const outputDevices = MediaEngineStore.getOutputDevices();
  const tmp4 = outputDevices[MediaEngineStore.getOutputDeviceId(MediaEngineStore)];
  const videoDevices = MediaEngineStore.getVideoDevices();
  const tmp6 = videoDevices[MediaEngineStore.getVideoDeviceId(MediaEngineStore)];
  let name;
  if (tmp6 != null) {
    name = tmp6.name;
  }
  const obj = { videoDeviceName: name, audioInputDeviceName: name1, audioInputDeviceHardwareId: tmp11(hardwareId), audioOutputDeviceName: name2, audioOutputDeviceHardwareId: tmp9Result(hardwareId1) };
  name1 = undefined;
  if (tmp2 != null) {
    name1 = tmp2.name;
  }
  hardwareId = undefined;
  tmp11 = sanitizeAudioDeviceHardwareIdDefault;
  if (tmp2 != null) {
    hardwareId = tmp2.hardwareId;
  }
  name2 = undefined;
  if (tmp4 != null) {
    name2 = tmp4.name;
  }
  hardwareId1 = undefined;
  tmp9Result = sanitizeAudioDeviceHardwareIdDefault;
  if (tmp4 != null) {
    hardwareId1 = tmp4.hardwareId;
  }
  return obj;
}
const result = size.fileFinishedImporting("modules/errors/av_errors/AVErrorContext.tsx");

export function getVoiceChannelErrorContext() {
  let mediaSessionId;
  const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  const obj = { channelId: voiceChannelId, mediaSessionId, rtcConnectionId: RTCConnectionStore.getRTCConnectionId(), mediaContext: BaseConnectionEvent.MediaEngineContextTypes.DEFAULT };
  mediaSessionId = RTCConnectionStore.getMediaSessionId();
  const merged = Object.assign(getCommonErrorContext());
  return obj;
}
export function getStreamErrorContext(streamKey) {
  let channelId;
  let mediaSessionId;
  let ownerId;
  let rTCConnectionId;
  const obj = StreamKeyUtils;
  ({ channelId, ownerId } = obj.decodeStreamKey(streamKey));
  obj.decodeStreamKey(streamKey);
  const rTCConnection = StreamRTCConnectionStore.getRTCConnection(streamKey);
  const obj2 = { channelId, mediaSessionId, rtcConnectionId: rTCConnectionId, mediaContext: BaseConnectionEvent.MediaEngineContextTypes.STREAM, streamKey, userId: ownerId };
  mediaSessionId = undefined;
  if (rTCConnection != null) {
    mediaSessionId = rTCConnection.getMediaSessionId();
  }
  rTCConnectionId = undefined;
  if (rTCConnection != null) {
    rTCConnectionId = rTCConnection.getRTCConnectionId();
  }
  const merged = Object.assign(getCommonErrorContext());
  return obj2;
}
export { getCommonErrorContext };
