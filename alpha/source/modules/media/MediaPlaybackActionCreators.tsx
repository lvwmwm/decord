// Module ID: 16526
// Function ID: 16527
// Name: MediaPlaybackActionCreators
// Dependencies: [572, 2]
// Exports: setMediaPlaybackPosition, setMediaPlaybackRate

// Module 16526 (MediaPlaybackActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media/MediaPlaybackActionCreators.tsx");

export function setMediaPlaybackRate(arr, VOICE_MESSAGE) {
  const obj = DispatcherDefault;
  const obj2 = { type: "MEDIA_PLAYBACK_RATE_UPDATE", rate: arr, playbackType: VOICE_MESSAGE };
  obj.dispatch(obj2);
}
export function setMediaPlaybackPosition(cacheKey, position, duration) {
  const obj = DispatcherDefault;
  const obj2 = { type: "MEDIA_PLAYBACK_POSITION_UPDATE", cacheKey, position, duration };
  obj.dispatch(obj2);
}
