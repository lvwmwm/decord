// Module ID: 5625
// Function ID: 5626
// Name: MediaEngineNative
// Dependencies: [109, 32, 5, 5603, 5626, 5627, 5628, 5632, 4, 2142, 5633, 5634, 1359, 1363, 5636, 5641, 5695, 2]

// Module 5625 (MediaEngineNative)
import _modDef1359 from "module_1359" /* 1359 */;
import utils_PlatformUtils from "utils/PlatformUtils" /* 1363 */;
import inject from "inject" /* 2142 */;
import VideoDefault from "Video" /* 5628 */;
import CameraDefault from "Camera" /* 5632 */;
import MediaEngineEvent from "MediaEngineEvent" /* 5633 */;
import ConnectionDefault from "Connection" /* 5636 */;
import Devices from "Devices" /* 5695 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import Constants_mod from "Constants" /* 5603 */;
import Constants_mod2 from "Constants" /* 5626 */;
import TypedEventEmitter from "TypedEventEmitter" /* 5627 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c0, c3, c4, closure_6, closure_7, signalSnapshotProcessed;

let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let map1;
let metroImportAll;
let metroImportDefault;
let tmp10;
let unpackModuleId;
const pollConnectionStatsDefault = tmp10(5634);
let closure_3 = ["id", "useGraphicsCapture", "useGraphicsCaptureApiLevel"];
let Constants = Constants_mod2;
({ QUEUE_METRICS_INTERVAL_MS: metroImportDefault, SIDECHAIN_COMPRESSION_MAX_RATIO: metroImportAll, SIDECHAIN_COMPRESSION_MAX_THRESHOLD: c9, SIDECHAIN_COMPRESSION_MIN_RATIO: c10, SIDECHAIN_COMPRESSION_MIN_THRESHOLD: unpackModuleId, ProcessPriority: closure_12 } = Constants);
Constants = Constants_mod2;
({ ClipsRecordingEvent: map1, DEFAULT_VOLUME: closure_14, DeviceTypes: closure_15, DISABLED_DEVICE_ID: closure_16, Features: closure_17, MediaEngineContextTypes: closure_18, NativeFeatures: closure_19, WATCHDOG_TIMEOUT_MS: closure_20 } = Constants);
class MediaEngineNative extends TypedEventEmitter {
  constructor() {
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let obj = new MediaEngineNative(tmp9, tmp8, tmp7, tmp6, tmp5, tmp4, tmp3, tmp2, tmp);
    obj.Video = VideoDefault;
    obj.Camera = CameraDefault;
    obj.audioInputDeviceId = videoInputDeviceId;
    obj.audioOutputDeviceId = videoInputDeviceId;
    obj.videoInputDeviceId = videoInputDeviceId;
    obj.connections = new Set();
    obj.lastVoiceActivity = -1;
    obj.audioSubsystem = "standard";
    obj.audioLayer = "";
    obj.deviceChangeGeneration = 0;
    obj.consecutiveWatchdogFailures = 0;
    obj.codecSurvey = null;
    obj.clipsRecordingEventContext = { id: "", soundshareId: 0, applicationName: "" };
    obj.clipsRecordingEventHandlerRegistered = false;
    new Set();
    const logger1 = new obj(4).Logger("MediaEngineNative");
    obj.logger = logger1;
    obj.handleDeviceChange = function handleDeviceChange(items, items2, items3) {
      if (items === undefined) {
        items = [];
      }
      let items1 = items;
      if (items === undefined) {
        items1 = [];
      }
      items2 = items;
      if (items === undefined) {
        items2 = [];
      }
      obj.deviceChangeGeneration = obj.deviceChangeGeneration + 1;
      const emit = obj.emit;
      const DeviceChange = obj(dependencyMap[10]).MediaEngineEvent.DeviceChange;
      obj = obj(dependencyMap[16]);
      const sanitizeDevicesResult = obj.sanitizeDevices(constants.AUDIO_INPUT, items);
      const obj2 = obj(dependencyMap[16]);
      const sanitizeDevicesResult1 = obj2.sanitizeDevices(constants.AUDIO_OUTPUT, items1);
      const obj3 = obj(dependencyMap[16]);
      emit(DeviceChange, sanitizeDevicesResult, sanitizeDevicesResult1, obj3.sanitizeDevices(constants.VIDEO_INPUT, items2));
    };
    obj.handleVolumeChange = function handleVolumeChange(arg0, arg1) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.VolumeChange, arg0 * closure_2_14, arg1 * closure_2_14);
    };
    obj.handleVoiceActivity = function handleVoiceActivity(arg0, arg1) {
      const timestamp = Date.now();
      let tmp4 = obj.listenerCount(obj(dependencyMap[10]).MediaEngineEvent.VoiceActivity) > 0;
      const tmp2 = obj;
      const tmp3 = dependencyMap;
      if (tmp4) {
        let tmp5 = -1 === obj.lastVoiceActivity;
        if (!tmp5) {
          const _Date = Date;
          tmp5 = Date.now() - obj.lastVoiceActivity > 20;
        }
        tmp4 = tmp5;
      }
      if (tmp4) {
        obj.lastVoiceActivity = timestamp;
        obj.emit(tmp2(tmp3[10]).MediaEngineEvent.VoiceActivity, arg0, arg1);
      }
    };
    obj.handleActiveSinksChange = function handleActiveSinksChange(arg0, arg1) {
      let closure_0 = arg0;
      let closure_1 = arg1;
      const connections = obj.connections;
      const item = connections.forEach((setHasActiveVideoOutputSink) => setHasActiveVideoOutputSink.setHasActiveVideoOutputSink(closure_0, closure_1, "MediaEngineNative.handleActiveSinksChange"));
    };
    obj.handleNewListener = function handleNewListener(arg0) {
      if (obj(dependencyMap[10]).MediaEngineEvent.VoiceActivity === arg0) {
        const tmpResult = obj(dependencyMap[9]);
        if (null != tmpResult.getVoiceEngine().setEmitVADLevel2) {
          const tmpResult3 = obj(dependencyMap[9]);
          const voiceEngine = tmpResult3.getVoiceEngine();
          voiceEngine.setEmitVADLevel2(true);
        } else {
          const tmpResult4 = obj(dependencyMap[9]);
          const voiceEngine1 = tmpResult4.getVoiceEngine();
          voiceEngine1.setEmitVADLevel(true, false, {});
        }
      } else if (obj(dependencyMap[10]).MediaEngineEvent.DeviceChange === arg0) {
        obj.emitCurrentDevices(obj.deviceChangeGeneration);
      }
    };
    obj.handleRemoveListener = function handleRemoveListener(arg0) {
      if (arg0 === obj(dependencyMap[10]).MediaEngineEvent.VoiceActivity) {
        const tmpResult = obj(dependencyMap[9]);
        if (null != tmpResult.getVoiceEngine().setEmitVADLevel2) {
          const tmpResult3 = obj(dependencyMap[9]);
          const voiceEngine = tmpResult3.getVoiceEngine();
          voiceEngine.setEmitVADLevel2(obj.listenerCount(obj(dependencyMap[10]).MediaEngineEvent.VoiceActivity) > 0);
        } else {
          const tmpResult4 = obj(dependencyMap[9]);
          const voiceEngine1 = tmpResult4.getVoiceEngine();
          voiceEngine1.setEmitVADLevel(obj.listenerCount(obj(dependencyMap[10]).MediaEngineEvent.VoiceActivity) > 0, false, {});
        }
      }
    };
    obj.handleVideoInputInitialization = function handleVideoInputInitialization(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.VideoInputInitialized, arg0);
    };
    obj.handleAudioInputInitialization = function handleAudioInputInitialization(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.AudioInputInitialized, arg0);
    };
    obj.handleNativeScreenSharePickerUpdate = function handleNativeScreenSharePickerUpdate(arg0, arg1) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.NativeScreenSharePickerUpdate, arg0, arg1);
    };
    obj.handleNativeScreenSharePickerCancel = function handleNativeScreenSharePickerCancel(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.NativeScreenSharePickerCancel, arg0);
    };
    obj.handleNativeScreenSharePickerError = function handleNativeScreenSharePickerError(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.NativeScreenSharePickerError, arg0);
    };
    obj.handleAudioDeviceModuleErrorCallback = function handleAudioDeviceModuleErrorCallback(arg0, arg1, arg2) {
      if (-100 !== arg0) {
        const emit = obj.emit;
        const AudioDeviceModuleError = obj(dependencyMap[10]).MediaEngineEvent.AudioDeviceModuleError;
        let tmp6 = null;
        if (null != arg2) {
          tmp6 = null;
          if ("" !== arg2) {
            tmp6 = arg2;
          }
        }
        emit(AudioDeviceModuleError, "RustAudioDeviceModule", arg0, arg1, tmp6);
      }
    };
    obj.handleVideoCodecErrorCallback = function handleVideoCodecErrorCallback(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.VideoCodecError, arg0);
    };
    obj.handleVoiceProcessingErrorCallback = function handleVoiceProcessingErrorCallback(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.VoiceProcessingError, arg0);
    };
    obj.handleVideoFilterErrorCallback = function handleVideoFilterErrorCallback(arg0, arg1) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.VideoFilterError, arg0, arg1);
    };
    obj.handleSpatialAudioStatusCallback = function handleSpatialAudioStatusCallback(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.SpatialAudioStatus, arg0);
    };
    obj.handleSystemMicrophoneModeChangeCallback = function handleSystemMicrophoneModeChangeCallback(arg0) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.SystemMicrophoneModeChange, arg0);
    };
    obj.handleDeviceHardwareMutedChange = function handleDeviceHardwareMutedChange(arg0, arg1) {
      obj.emit(obj(dependencyMap[10]).MediaEngineEvent.DeviceHardwareMutedChange, arg0, arg1);
    };
    const logger = obj.logger;
    logger.enableNativeLogger(true);
    let obj2 = obj(2142);
    let voiceEngine = obj2.getVoiceEngine();
    const result = voiceEngine.setDeviceChangeCallback(obj.handleDeviceChange);
    const result1 = voiceEngine.setVolumeChangeCallback(obj.handleVolumeChange);
    voiceEngine.setOnVoiceCallback(obj.handleVoiceActivity);
    if (voiceEngine.setVideoInputInitializationCallback != null) {
      const result2 = setVideoInputInitializationCallback(obj.handleVideoInputInitialization);
    }
    if (voiceEngine.setAudioInputInitializationCallback != null) {
      const result3 = setAudioInputInitializationCallback(obj.handleAudioInputInitialization);
    }
    if (voiceEngine.setAudioDeviceModuleErrorCallback != null) {
      const result4 = setAudioDeviceModuleErrorCallback(obj.handleAudioDeviceModuleErrorCallback);
    }
    voiceEngine.setTransportOptions({ idleJitterBufferFlush: true, ducking: false });
    if (voiceEngine.setNativeScreenSharePickerCallbacks != null) {
      const result5 = setNativeScreenSharePickerCallbacks(obj.handleNativeScreenSharePickerUpdate, obj.handleNativeScreenSharePickerCancel, obj.handleNativeScreenSharePickerError);
    }
    if (voiceEngine.setVideoCodecErrorCallback != null) {
      const result6 = setVideoCodecErrorCallback(obj.handleVideoCodecErrorCallback);
    }
    if (voiceEngine.setVoiceProcessingErrorCallback != null) {
      const result7 = setVoiceProcessingErrorCallback(obj.handleVoiceProcessingErrorCallback);
    }
    if (voiceEngine.setVideoFilterErrorCallback != null) {
      const result8 = setVideoFilterErrorCallback(obj.handleVideoFilterErrorCallback);
    }
    if (voiceEngine.setSpatialAudioStatusCallback != null) {
      const result9 = setSpatialAudioStatusCallback(obj.handleSpatialAudioStatusCallback);
    }
    if (voiceEngine.setSystemMicrophoneModeChangeCallback != null) {
      const result10 = setSystemMicrophoneModeChangeCallback(obj.handleSystemMicrophoneModeChangeCallback);
    }
    obj.on("removeListener", obj.handleRemoveListener);
    obj.on("newListener", obj.handleNewListener);
    const tmp13Result = obj(2142);
    if (null != tmp13Result.getVoiceEngine().getAudioSubsystem) {
      const tmp13Result2 = obj(2142);
      let voiceEngine1 = tmp13Result2.getVoiceEngine();
      const audioSubsystem = voiceEngine1.getAudioSubsystem((audioSubsystem, audioLayer) => {
        obj.audioSubsystem = audioSubsystem;
        obj.audioLayer = audioLayer;
      });
    }
    if (null != voiceEngine.pingVoiceThread) {
      obj.watchdogTick();
    }
    if (null != voiceEngine.setActiveSinksChangeCallback) {
      const result11 = voiceEngine.setActiveSinksChangeCallback(obj.handleActiveSinksChange);
    }
    const setClipsV3Enabled = voiceEngine.setClipsV3Enabled;
    if (setClipsV3Enabled != null) {
      setClipsV3Enabled(true);
    }
    const setOnClipsMlDetection = voiceEngine.setOnClipsMlDetection;
    if (setOnClipsMlDetection != null) {
      const result12 = setOnClipsMlDetection((arg0) => {
        if (arg0.length > 0) {
          obj.emit(MediaEngineEvent.MediaEngineEvent.ClipsMlDetection, arg0);
        }
      });
    }
    pollConnectionStatsDefault(obj);
    function pollMetrics() {
      return obj(...arguments);
    }
    obj = function _pollMetrics() {
      obj = _asyncToGenerator(async function(arg0, value) {
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp2 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            let v0;
            let closure_1;
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                v0 = 0;
                let voiceEngine;
                closure_1 = undefined;
                const tmp25 = closure_2_1;
                if (!tmp25) {
                  const obj2 = v0(c2[9]);
                  voiceEngine = obj2.getVoiceEngine();
                  const self = this;
                  const self2 = this;
                  const promise = new Promise((arg0) => {
                    let pollQueueMetrics;
                    let closure_0 = arg0;
                    pollQueueMetrics = pollQueueMetrics.pollQueueMetrics;
                    if (pollQueueMetrics != null) {
                      pollQueueMetrics((arg0) => {
                        closure_0(arg0);
                      });
                    }
                  });
                  c2 = 1;
                  c3 = 1;
                  const obj5 = { value: promise, done: false };
                  return obj5;
                }
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_1 = value;
              closure_1.periodMs = periodMs;
              closure_129_0.emit(v0(c2[10]).MediaEngineEvent.VoiceQueueMetrics, closure_1);
              const _setTimeout = setTimeout;
              const timerId = setTimeout(closure_129_2, periodMs);
            }
            c3 = 3;
            return { value: "JSON", done: null };
          } catch (tmp21) {
            c3 = 3;
            throw tmp21;
          }
        }
      });
      return obj(...arguments);
    };
    let c1 = false;
    obj.on(obj(5633).MediaEngineEvent.Destroy, () => {
      c1 = true;
      return true;
    });
    let timerId = setTimeout(pollMetrics, closure_7);
    return obj;
  }
  destroy() {
    this.eachConnection((destroy) => destroy.destroy());
    this.emit(MediaEngineEvent.MediaEngineEvent.Destroy);
    this.removeAllListeners();
  }
  interact() {

  }
  static supported() {
    const obj = inject;
    return obj.supported();
  }
  supported() {
    return true;
  }
  supports(arg0) {
    const tmp = constants3;
    if (constants3.LEGACY_AUDIO_SUBSYSTEM === arg0) {
      const obj49 = inject;
      return obj49.supportsFeature(constants5.VOICE_LEGACY_SUBSYSTEM);
    } else if (tmp.EXPERIMENTAL_AUDIO_SUBSYSTEM === arg0) {
      const obj48 = inject;
      return obj48.supportsFeature(constants5.VOICE_EXPERIMENTAL_SUBSYSTEM);
    } else if (tmp.AUTOMATIC_AUDIO_SUBSYSTEM === arg0) {
      const obj47 = inject;
      return obj47.supportsFeature(constants5.VOICE_AUTOMATIC_SUBSYSTEM);
    } else if (tmp.AUDIO_SUBSYSTEM_DEFERRED_SWITCH === arg0) {
      const obj46 = inject;
      return obj46.supportsFeature(constants5.VOICE_SUBSYSTEM_DEFERRED_SWITCH);
    } else if (tmp.AUDIO_BYPASS_SYSTEM_INPUT_PROCESSING === arg0) {
      const obj45 = inject;
      return obj45.supportsFeature(constants5.VOICE_BYPASS_SYSTEM_AUDIO_INPUT_PROCESSING);
    } else if (tmp.DEBUG_LOGGING === arg0) {
      const obj44 = inject;
      return obj44.supportsFeature(constants5.DEBUG_LOGGING);
    } else if (tmp.SOUNDSHARE === arg0) {
      const obj43 = inject;
      return obj43.supportsFeature(constants5.SOUNDSHARE);
    } else if (tmp.SCREEN_SOUNDSHARE === arg0) {
      const obj42 = inject;
      return obj42.supportsFeature(constants5.SCREEN_SOUNDSHARE);
    } else if (tmp.ELEVATED_HOOK === arg0) {
      const obj41 = inject;
      return obj41.supportsFeature(constants5.ELEVATED_HOOK);
    } else if (tmp.LOOPBACK === arg0) {
      const obj40 = inject;
      return obj40.supportsFeature(constants5.LOOPBACK);
    } else if (tmp.WUMPUS_VIDEO === arg0) {
      const obj39 = inject;
      return obj39.supportsFeature(constants5.WUMPUS_VIDEO);
    } else if (tmp.HYBRID_VIDEO === arg0) {
      const obj38 = inject;
      return obj38.supportsFeature(constants5.HYBRID_VIDEO);
    } else {
      if (tmp.ATTENUATION !== arg0) {
        if (tmp.VIDEO_HOOK !== arg0) {
          if (tmp.EXPERIMENTAL_SOUNDSHARE === arg0) {
            const obj36 = inject;
            return obj36.supportsFeature(constants5.SOUNDSHARE_LOOPBACK);
          } else if (tmp.REMOTE_LOCUS_NETWORK_CONTROL === arg0) {
            const obj35 = inject;
            return obj35.supportsFeature(constants5.REMOTE_LOCUS_NETWORK_CONTROL);
          } else if (tmp.SCREEN_PREVIEWS === arg0) {
            const obj34 = inject;
            return obj34.supportsFeature(constants5.SCREEN_PREVIEWS);
          } else if (tmp.CLIPS === arg0) {
            const obj33 = inject;
            return obj33.supportsFeature(constants5.CLIPS);
          } else if (tmp.CLIPS_RECORDING_READY_EVENTS === arg0) {
            const obj32 = inject;
            return obj32.supportsFeature(constants5.CLIPS_RECORDING_READY_EVENTS);
          } else if (tmp.UNIFIED_CAPTURE_BROKER === arg0) {
            const obj31 = inject;
            return obj31.supportsFeature(constants5.UNIFIED_CAPTURE_BROKER);
          } else if (tmp.CONJURE_SNAPSHOT === arg0) {
            const obj30 = inject;
            return obj30.supportsFeature(constants5.CONJURE_SNAPSHOT);
          } else if (tmp.MICROPHONE_STREAM === arg0) {
            const obj29 = inject;
            return obj29.supportsFeature(constants5.MICROPHONE_STREAM);
          } else if (tmp.WINDOW_PREVIEWS === arg0) {
            const obj28 = inject;
            return obj28.supportsFeature(constants5.WINDOW_PREVIEWS);
          } else if (tmp.AUDIO_DEBUG_STATE === arg0) {
            const obj27 = inject;
            return obj27.supportsFeature(constants5.AUDIO_DEBUG_STATE);
          } else if (tmp.CONNECTION_REPLAY === arg0) {
            const obj26 = inject;
            return obj26.supportsFeature(constants5.CONNECTION_REPLAY);
          } else if (tmp.SIMULCAST === arg0) {
            const obj24 = inject;
            let supportsFeatureResult = obj24.supportsFeature(constants5.SIMULCAST);
            const tmp67 = require;
            const tmp69 = constants5;
            if (supportsFeatureResult) {
              const tmp67Result = tmp67(2142);
              supportsFeatureResult = tmp67Result.supportsFeature(tmp69.SIMULCAST_BUGFIX);
            }
            return supportsFeatureResult;
          } else if (tmp.RTC_REGION_RANKING === arg0) {
            const obj23 = inject;
            return obj23.supportsFeature(constants5.RTC_REGION_RANKING);
          } else if (tmp.ELECTRON_VIDEO === arg0) {
            const obj22 = inject;
            return obj22.supportsFeature(constants5.ELECTRON_VIDEO);
          } else if (tmp.MEDIAPIPE === arg0) {
            const obj21 = inject;
            return obj21.supportsFeature(constants5.MEDIAPIPE);
          } else if (tmp.VIDEO_BACKGROUND_FILTER === arg0) {
            const obj18 = utils_PlatformUtils;
            let isDesktopResult = obj18.isDesktop();
            if (isDesktopResult) {
              const tmp53Result = inject;
              isDesktopResult = tmp53Result.supportsFeature(constants5.MEDIAPIPE);
            }
            if (!isDesktopResult) {
              const tmp53Result2 = inject;
              isDesktopResult = tmp53Result2.supportsFeature(constants5.VIDEO_BACKGROUND_FILTER);
            }
            return isDesktopResult;
          } else if (tmp.FIXED_KEYFRAME_INTERVAL === arg0) {
            const obj17 = inject;
            return obj17.supportsFeature(constants5.FIXED_KEYFRAME_INTERVAL);
          } else if (tmp.FIRST_FRAME_CALLBACK === arg0) {
            const obj16 = inject;
            return obj16.supportsFeature(constants5.FIRST_FRAME_CALLBACK);
          } else if (tmp.REMOTE_USER_MULTI_STREAM === arg0) {
            const obj15 = inject;
            return obj15.supportsFeature(constants5.REMOTE_USER_MULTI_STREAM);
          } else if (tmp.IMAGE_QUALITY_MEASUREMENT === arg0) {
            const obj14 = inject;
            return obj14.supportsFeature(constants5.IMAGE_QUALITY_MEASUREMENT);
          } else if (tmp.GO_LIVE_HARDWARE === arg0) {
            const obj13 = inject;
            return obj13.supportsFeature(constants5.GO_LIVE_HARDWARE);
          } else if (tmp.SCREEN_CAPTURE_KIT === arg0) {
            const obj12 = inject;
            return obj12.supportsFeature(constants5.SCREEN_CAPTURE_KIT);
          } else if (tmp.NATIVE_SCREENSHARE_PICKER === arg0) {
            const obj11 = inject;
            return obj11.supportsFeature(constants5.NATIVE_SCREENSHARE_PICKER);
          } else if (tmp.DAVE_PAIRWISE_FINGERPRINT === arg0) {
            const obj10 = inject;
            return obj10.supportsFeature(constants5.DAVE_PAIRWISE_FINGERPRINT);
          } else if (tmp.OFFLOAD_ADM_CONTROLS === arg0) {
            const obj9 = inject;
            return obj9.supportsFeature(constants5.OFFLOAD_ADM_CONTROLS);
          } else if (tmp.VAAPI === arg0) {
            const obj8 = inject;
            return obj8.supportsFeature(constants5.VAAPI);
          } else if (tmp.GAMESCOPE_CAPTURE === arg0) {
            const obj7 = inject;
            return obj7.supportsFeature(constants5.GAMESCOPE_CAPTURE);
          } else if (tmp.ASYNC_VIDEO_INPUT_DEVICE_INIT === arg0) {
            const obj6 = inject;
            return obj6.supportsFeature(constants5.ASYNC_VIDEO_INPUT_DEVICE_INIT);
          } else if (tmp.PORT_AWARE_LATENCY_TESTING === arg0) {
            const obj5 = inject;
            return obj5.supportsFeature(constants5.PORT_AWARE_LATENCY_TESTING);
          } else if (tmp.SPATIAL_AUDIO === arg0) {
            const obj4 = inject;
            return obj4.supportsFeature(constants5.SPATIAL_AUDIO);
          } else if (tmp.KRISP_NATIVE_ERROR === arg0) {
            const obj3 = inject;
            return obj3.supportsFeature(constants5.KRISP_NATIVE_ERROR);
          } else if (tmp.UDP_ENDPOINT_UPDATE === arg0) {
            const obj2 = inject;
            return obj2.supportsFeature(constants5.UDP_ENDPOINT_UPDATE);
          } else if (tmp.ACTIVITY_CAPTURE === arg0) {
            const obj = inject;
            return obj.supportsFeature(constants5.ACTIVITY_CAPTURE);
          } else {
            if (tmp.DIAGNOSTICS !== arg0) {
              if (tmp.NATIVE_PING !== arg0) {
                if (tmp.AUTOMATIC_VAD !== arg0) {
                  if (tmp.AUDIO_INPUT_DEVICE !== arg0) {
                    if (tmp.AUDIO_OUTPUT_DEVICE !== arg0) {
                      if (tmp.QOS !== arg0) {
                        if (tmp.VOICE_PROCESSING !== arg0) {
                          if (tmp.AUTO_ENABLE !== arg0) {
                            if (tmp.VIDEO !== arg0) {
                              if (tmp.DESKTOP_CAPTURE !== arg0) {
                                if (tmp.DESKTOP_CAPTURE_FORMAT !== arg0) {
                                  if (tmp.DESKTOP_CAPTURE_APPLICATIONS !== arg0) {
                                    if (tmp.VOICE_PANNING !== arg0) {
                                      if (tmp.AEC_DUMP !== arg0) {
                                        if (tmp.DISABLE_VIDEO !== arg0) {
                                          if (tmp.SAMPLE_PLAYBACK !== arg0) {
                                            if (tmp.NOISE_SUPPRESSION !== arg0) {
                                              if (tmp.AUTOMATIC_GAIN_CONTROL !== arg0) {
                                                if (tmp.SIDECHAIN_COMPRESSION !== arg0) {
                                                  return false;
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
            return true;
          }
        }
      }
      const tmp106 = _modDef1359;
      let family;
      const tmp104 = importDefault;
      if (tmp106 != null) {
        const os = tmp106.os;
        if (os != null) {
          family = os.family;
        }
      }
      let isMatch = null != family;
      if (isMatch) {
        const obj37 = /^win/i;
        isMatch = obj37.test(tmp104(1359).os.family);
      }
      return isMatch;
    }
  }
  connect(arg0, arg1, videoSupported) {
    let obj2;
    const self = this;
    let obj = obj2(2142);
    if (!obj.supportsFeature(constants5.EXPERIMENT_CONFIG)) {
      videoSupported.experiments = undefined;
    }
    let flag = videoSupported.videoSupported;
    const create = self(5636).create;
    const tmp3 = self(5636);
    if (flag == null) {
      flag = true;
    }
    if (flag) {
      flag = self.supports(constants3.VIDEO);
    }
    obj2 = create(arg0, arg1, videoSupported, flag);
    obj2.on(obj2(5641).BaseConnectionEvent.Destroy, (arg0) => {
      const connections = self.connections;
      connections.delete(arg0);
      if (self.connectionsEmpty()) {
        const obj = inject;
        obj.setProcessPriority(constants.NORMAL);
        obj2 = inject;
        const voiceEngine = obj2.getVoiceEngine();
        const setNativeThreadsPriority = voiceEngine.setNativeThreadsPriority;
        if (setNativeThreadsPriority != null) {
          const result = setNativeThreadsPriority(0);
        }
      }
    });
    obj2.on(obj2(5641).BaseConnectionEvent.Connected, () => {
      obj2.setVideoBroadcast(self.shouldConnectionBroadcastVideo(obj2));
    });
    obj2.on(obj2(5641).BaseConnectionEvent.Silence, (arg0) => {
      self.emit(MediaEngineEvent.MediaEngineEvent.Silence, arg0);
    });
    let connections = self.connections;
    connections.add(obj2);
    let HIGH = videoSupported.processPriority;
    const setProcessPriority = obj2(2142).setProcessPriority;
    obj2(2142);
    if (HIGH == null) {
      HIGH = constants.HIGH;
    }
    setProcessPriority(HIGH);
    if (null != videoSupported.threadPriorityConfiguration) {
      const tmpResult2 = obj2(2142);
      let voiceEngine = tmpResult2.getVoiceEngine();
      let setNativeThreadsPriority = voiceEngine.setNativeThreadsPriority;
      if (setNativeThreadsPriority != null) {
        let result = setNativeThreadsPriority(videoSupported.threadPriorityConfiguration);
      }
    }
    self.emit(tmp(5633).MediaEngineEvent.Connection, obj2);
    return obj2;
  }
  shouldConnectionBroadcastVideo(context) {
    let hasDesktopSourceResult = context.context === constants4.DEFAULT;
    if (hasDesktopSourceResult) {
      const self = this;
      hasDesktopSourceResult = this.videoInputDeviceId !== authStore3;
    }
    if (!hasDesktopSourceResult) {
      hasDesktopSourceResult = context.hasDesktopSource();
    }
    return hasDesktopSourceResult;
  }
  eachConnection(arg0, arg1) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const connections = this.connections;
    const item = connections.forEach((context) => {
      const tmp2 = null != closure_1 && context.context !== tmp;
      if (!tmp2) {
        closure_0(context);
      }
    });
  }
  enable() {
    return Promise.resolve();
  }
  setAudioMixerOptions(audioMixerOptions) {
    const obj = inject;
    if (obj.supportsFeature(constants5.SPATIAL_AUDIO)) {
      const tmpResult = inject;
      const voiceEngine = tmpResult.getVoiceEngine();
      const obj2 = { audioMixerOptions };
      voiceEngine.setTransportOptions(obj2);
    }
  }
  getSpatialAudioHrtfFiles() {
    let obj3;
    const obj = inject;
    if (obj.supportsFeature(constants5.SPATIAL_AUDIO)) {
      const tmpResult = inject;
      const voiceEngine = tmpResult.getVoiceEngine();
      const getSpatialAudioHrtfFiles = voiceEngine.getSpatialAudioHrtfFiles;
      let spatialAudioHrtfFiles;
      if (getSpatialAudioHrtfFiles != null) {
        spatialAudioHrtfFiles = getSpatialAudioHrtfFiles();
      }
      if (spatialAudioHrtfFiles == null) {
        spatialAudioHrtfFiles = { directory: null, files: [] };
        const obj2 = { directory: null, files: [] };
      }
      obj3 = spatialAudioHrtfFiles;
    } else {
      obj3 = { directory: null, files: [] };
    }
    return obj3;
  }
  getSpatialAudioVersion() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const getSpatialAudioVersion = voiceEngine.getSpatialAudioVersion;
    let num;
    if (getSpatialAudioVersion != null) {
      num = getSpatialAudioVersion();
    }
    if (num == null) {
      num = 0;
    }
    return num;
  }
  getSpatialAudioStats() {
    let flag = arg0;
    if (arg0 === undefined) {
      flag = true;
    }
    const promise = new Promise((fn) => {
      let closure_0 = fn;
      const obj = inject;
      const voiceEngine = obj.getVoiceEngine();
      const obj3 = inject;
      if (obj3.supportsFeature(constants.SPATIAL_AUDIO)) {
        if (null != voiceEngine.getSpatialAudioStats) {
          const spatialAudioStats = voiceEngine.getSpatialAudioStats((arg0) => {
            try {
              const _JSON = JSON;
              closure_0(JSON.parse(arg0));
            } catch (err) {
              closure_0(null);
            }
          }, flag);
        }
      }
      fn(null);
    });
    return promise;
  }
  setAudioInputBypassSystemProcessing(bypassSystemProcessing) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const obj2 = { bypassSystemProcessing };
    voiceEngine.setTransportOptions(obj2);
  }
  setAudioOutputBufferDurationMs(windowsOutputBufferDurationMs) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const obj2 = { windowsOutputBufferDurationMs };
    voiceEngine.setTransportOptions(obj2);
  }
  setInputVolume(arg0) {
    let tmp = arg0;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setInputVolume = voiceEngine.setInputVolume;
    if (arg0 == null) {
      tmp = gesture;
    }
    setInputVolume(tmp / gesture);
  }
  setOutputVolume(arg0) {
    let tmp = arg0;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setOutputVolume = voiceEngine.setOutputVolume;
    if (arg0 == null) {
      tmp = gesture;
    }
    setOutputVolume(tmp / gesture);
  }
  getAudioInputDevices() {
    const obj = Devices;
    return obj.getAudioInputDevices();
  }
  getNoiseCancellationStats() {
    const promise = new Promise((fn) => {
      let closure_0 = fn;
      const obj = require("inject");
      const voiceEngine = obj.getVoiceEngine();
      if (null != voiceEngine.getNoiseCancellationStats) {
        const noiseCancellationStats = voiceEngine.getNoiseCancellationStats((arg0) => closure_0(JSON.parse(arg0)));
      } else {
        fn(null);
      }
    });
    return promise;
  }
  setNoiseCancellationEnableStats(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setNoiseCancellationEnableStats = voiceEngine.setNoiseCancellationEnableStats;
    if (setNoiseCancellationEnableStats != null) {
      const result = setNoiseCancellationEnableStats(arg0);
    }
  }
  setAudioInputDevice(audioInputDeviceId) {
    const self = this;
    audioInputDeviceId = this.audioInputDeviceId;
    this.audioInputDeviceId = audioInputDeviceId;
    const obj = inject;
    if (obj.supportsFeature(constants5.SET_AUDIO_DEVICE_BY_ID)) {
      const tmpResult = inject;
      const voiceEngine = tmpResult.getVoiceEngine();
      voiceEngine.setInputDevice(audioInputDeviceId);
    } else {
      const result = self.setAudioInputDeviceByIndex(audioInputDeviceId);
    }
    self.emit(MediaEngineEvent.MediaEngineEvent.SelectedDeviceChange, constants2.AUDIO_INPUT, audioInputDeviceId, audioInputDeviceId);
  }
  setAudioInputDeviceByIndex(audioInputDeviceId) {
    return (async (arg0, value) => {
      let closure_0;
      let obj4;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let closure_2;
          let index;
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp4;
              audioInputDeviceId = undefined;
              index = undefined;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: obj4.getAudioInputDevices(), done: false };
              obj4 = audioInputDeviceId(closure_2[16]);
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            audioInputDeviceId = value;
            const found = audioInputDeviceId.find((id) => id.id === closure_1_0);
            audioInputDeviceId = found;
            if (found == null) {
              audioInputDeviceId = audioInputDeviceId[0];
            }
            index = audioInputDeviceId;
            if (null != index) {
              const obj = audioInputDeviceId(closure_2[9]);
              const voiceEngine = obj.getVoiceEngine();
              voiceEngine.setInputDevice(index.index);
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp18) {
          c4 = 3;
          throw tmp18;
        }
      }
    })();
  }
  getAudioOutputDevices() {
    const obj = Devices;
    return obj.getAudioOutputDevices();
  }
  setAudioOutputDevice(audioOutputDeviceId) {
    const self = this;
    audioOutputDeviceId = this.audioOutputDeviceId;
    this.audioOutputDeviceId = audioOutputDeviceId;
    const obj = inject;
    if (obj.supportsFeature(constants5.SET_AUDIO_DEVICE_BY_ID)) {
      const tmpResult = inject;
      const voiceEngine = tmpResult.getVoiceEngine();
      voiceEngine.setOutputDevice(audioOutputDeviceId);
    } else {
      const result = self.setAudioOutputDeviceByIndex(audioOutputDeviceId);
    }
    self.emit(MediaEngineEvent.MediaEngineEvent.SelectedDeviceChange, constants2.AUDIO_OUTPUT, audioOutputDeviceId, audioOutputDeviceId);
  }
  setAudioOutputDeviceByIndex(audioOutputDeviceId) {
    return (async (arg0, value) => {
      let closure_0;
      let obj4;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let closure_2;
          let index;
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_2 = tmp4;
              audioOutputDeviceId = undefined;
              index = undefined;
              c3 = 1;
              c4 = 1;
              const obj5 = { value: obj4.getAudioOutputDevices(), done: false };
              obj4 = audioOutputDeviceId(closure_2[16]);
              return obj5;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            audioOutputDeviceId = value;
            const found = audioOutputDeviceId.find((id) => id.id === closure_1_0);
            audioOutputDeviceId = found;
            if (found == null) {
              audioOutputDeviceId = audioOutputDeviceId[0];
            }
            index = audioOutputDeviceId;
            if (null != index) {
              const obj = audioOutputDeviceId(closure_2[9]);
              const voiceEngine = obj.getVoiceEngine();
              voiceEngine.setOutputDevice(index.index);
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp18) {
          c4 = 3;
          throw tmp18;
        }
      }
    })();
  }
  getVideoInputDevices() {
    const obj = Devices;
    return obj.getVideoInputDevices();
  }
  setVideoInputDevice(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let tmp;
          let id;
          let closure_2;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              let closure_1 = tmp4;
              tmp = undefined;
              id = undefined;
              closure_2 = undefined;
              c2 = 1;
              c3 = 1;
              const obj5 = { value: self.getVideoInputDevices(), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            tmp = value.find((id) => id.id === closure_1_0);
            if (null != tmp) {
              id = tmp.id;
            } else {
              id = closure_1_16;
            }
            if (id !== closure_129_1.videoInputDeviceId) {
              closure_129_1.videoInputDeviceId = id;
              const obj8 = tmp(c2[9]);
              if (obj8.supportsFeature(constants.SET_VIDEO_DEVICE_BY_ID)) {
                let tmp22;
                if (null != tmp) {
                  if (null != tmp.originalId) {
                    let id2;
                    if ("" !== tmp.originalId) {
                      id2 = tmp.originalId;
                    }
                    tmp22 = id2;
                  }
                  id2 = tmp.id;
                } else {
                  tmp22 = closure_1_16;
                }
                closure_2 = tmp22;
                const obj2 = tmp(c2[9]);
                const voiceEngine = obj2.getVoiceEngine();
                voiceEngine.setVideoInputDevice(closure_2);
              } else {
                const obj = tmp(c2[9]);
                const voiceEngine1 = obj.getVoiceEngine();
                let num3 = -1;
                const setVideoInputDevice = voiceEngine1.setVideoInputDevice;
                if (null != tmp) {
                  num3 = tmp.index;
                }
                setVideoInputDevice(num3);
              }
              const connections = closure_129_1.connections;
              const item = connections.forEach((setVideoBroadcast) => setVideoBroadcast.setVideoBroadcast(closure_1_1.shouldConnectionBroadcastVideo(setVideoBroadcast)));
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp42) {
          c3 = 3;
          throw tmp42;
        }
      }
    })();
  }
  getVideoInputDeviceId() {
    return this.videoInputDeviceId;
  }
  setAsyncVideoInputDeviceInit(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setAsyncVideoInputDeviceInitSetting = voiceEngine.setAsyncVideoInputDeviceInitSetting;
    if (setAsyncVideoInputDeviceInitSetting != null) {
      const result = setAsyncVideoInputDeviceInitSetting(arg0);
    }
    const tmpResult = inject;
    const voiceEngine1 = tmpResult.getVoiceEngine();
    const setAsyncVideoInputDeviceInit = voiceEngine1.setAsyncVideoInputDeviceInit;
    if (setAsyncVideoInputDeviceInit != null) {
      const result1 = setAsyncVideoInputDeviceInit(arg0);
    }
  }
  getCodecCapabilities(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const codecCapabilities = voiceEngine.getCodecCapabilities(arg0);
  }
  setGoLiveSource(arg0, arg1) {
    const self = this;
    let closure_1 = arg0;
    let closure_0 = arg1;
    if (null != arg0) {
      self.eachConnection((streamUserId) => {
        const tmp = closure_0 === constants.STREAM && streamUserId.streamUserId !== streamUserId.userId;
        if (!tmp) {
          streamUserId.setGoLiveSource(closure_1);
          streamUserId.setVideoBroadcast(self.shouldConnectionBroadcastVideo(streamUserId));
        }
      }, arg1);
    } else {
      self.eachConnection((clearDesktopSource) => {
        clearDesktopSource.clearDesktopSource();
        clearDesktopSource.clearGoLiveDevices();
        clearDesktopSource.setSoundshareSource(0, false);
        clearDesktopSource.setVideoBroadcast(self.shouldConnectionBroadcastVideo(clearDesktopSource));
      }, arg1);
    }
  }
  setClipsSource(quality) {
    let allowScreenCaptureKit;
    let hdrCaptureMode;
    let id;
    let minCaptureHeight;
    let minCaptureWidth;
    let num10;
    let rounded;
    let soundshareId;
    let useGraphicsCapture;
    let useLoopback;
    let useQuartzCapturer;
    let useVideoHook;
    let videoHookAllowDx12;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.setClipsSource) {
      if (null != voiceEngine.setOnClipsRecordingEvent) {
        if (null != voiceEngine.applyClipsSettings) {
          if (null != quality) {
            let result;
            let parts;
            quality = quality.quality;
            const resolution = quality.resolution;
            const frameRate = quality.frameRate;
            if (resolution <= 480) {
              result = resolution / 3 * 4;
            } else {
              result = resolution / 9 * 16;
            }
            const self = this;
            const desktopDescription = quality.desktopDescription;
            ({ id, soundshareId } = desktopDescription);
            const obj2 = { id, soundshareId, applicationName: quality.applicationName };
            this.clipsRecordingEventContext = obj2;
            ({ useLoopback, useVideoHook, useGraphicsCapture, useQuartzCapturer, allowScreenCaptureKit, hdrCaptureMode, videoHookAllowDx12, minCaptureWidth, minCaptureHeight } = desktopDescription);
            const result1 = this.registerClipsRecordingEventHandler();
            const applyClipsSettings = voiceEngine.applyClipsSettings;
            if (applyClipsSettings != null) {
              size = { useVideoHook, useGraphicsCapture, useQuartzCapturer, allowScreenCaptureKit, hdrCaptureMode, videoHookAllowDx12, soundshareLoopback: useLoopback, frameRate, width: result, height: resolution, bitrateKbps: rounded, videoEncoderExperiments: quality.videoEncoderExperiments, minCaptureWidth, minCaptureHeight };
              const bitratePercent = quality.bitratePercent;
              rounded = undefined;
              if (null != bitratePercent) {
                const _Math = Math;
                const _Math2 = Math;
                const _Math3 = Math;
                rounded = Math.round(6000 * Math.min(100, Math.max(10, bitratePercent)) / 100);
              }
              applyClipsSettings(size);
            }
            if (null != id) {
              parts = id.split(":");
            } else {
              parts = ["", ""];
            }
            const tmp8 = _slicedToArray(parts, 2);
            const first = tmp8[0];
            const obj3 = { id: tmp8[1], soundshareId: num10 };
            num10 = 0;
            const setClipsSource = voiceEngine.setClipsSource;
            if (null != soundshareId) {
              num10 = soundshareId;
            }
            setClipsSource(obj3);
          } else {
            voiceEngine.setClipsSource({ id: "", soundshareId: 0 });
          }
        }
      }
    }
  }
  startSnapshotCapture(width, arg1) {
    let num2;
    let closure_0 = arg1;
    const self = this;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const tmp2 = null != voiceEngine.startSnapshotCapture && null != voiceEngine.signalSnapshotProcessed;
    if (tmp2) {
      const tmp3 = width;
      let num = width.width;
      const startSnapshotCapture = voiceEngine.startSnapshotCapture;
      if (num == null) {
        num = 0;
      }
      size = { width: num, height: num2, intervalMs: width.intervalMs };
      num2 = width.height;
      if (num2 == null) {
        num2 = 0;
      }
      closure_0 = _asyncToGenerator(async (arg0, image, width, height, encodeMs) => {
        closure_0 = arg0;
        let c9 = 0;
        let c10 = 0;
        let c8 = 0;
        return (async (arg0, value, arg2, arg3, arg4) => {
          if (c10 === 2) {
            c10 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              return { value, done: true };
            } else {
              return { value: "JSON", done: null };
            }
          } else {
            try {
              c10 = 2;
              if (0 === c9) {
                if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c10 = 3;
                  return { value, done: true };
                } else {
                  closure_6 = tmp;
                  c8 = 2;
                  signalSnapshotProcessed = Promise.resolve();
                  c9 = 3;
                  c10 = 1;
                  return { value: signalSnapshotProcessed, done: false };
                }
              } else if (1 === c9) {
                signalSnapshotProcessed = closure_6;
                c8 = 0;
                const signalSnapshotProcessed2 = width.signalSnapshotProcessed;
                const tmp34 = closure_7;
                if (signalSnapshotProcessed2 != null) {
                  signalSnapshotProcessed = signalSnapshotProcessed2(closure_0);
                }
                throw tmp34;
              } else {
                if (2 === c9) {
                  c8 = 1;
                  let closure_5 = closure_7;
                  const logger = image.logger;
                  logger.error("Snapshot consumer failed:", closure_5);
                } else if (3 === c9) {
                  if (arg0 === 1) {
                    c10 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c8 = 0;
                    signalSnapshotProcessed = width.signalSnapshotProcessed;
                    if (signalSnapshotProcessed != null) {
                      const result = signalSnapshotProcessed(closure_0);
                    }
                    c10 = 3;
                    return { value, done: true };
                  } else {
                    size = { image, mimeType: "image/png", width, height, encodeMs };
                    signalSnapshotProcessed = closure_0(size);
                    c9 = 4;
                    c10 = 1;
                    return { value: signalSnapshotProcessed, done: false };
                  }
                } else if (arg0 === 1) {
                  c10 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c8 = 0;
                  signalSnapshotProcessed = width.signalSnapshotProcessed;
                  if (signalSnapshotProcessed != null) {
                    const result1 = signalSnapshotProcessed(closure_0);
                  }
                  c10 = 3;
                  return { value, done: true };
                } else {
                  c8 = 1;
                }
                c8 = 0;
                signalSnapshotProcessed = width.signalSnapshotProcessed;
                if (signalSnapshotProcessed != null) {
                  const result2 = signalSnapshotProcessed(closure_0);
                }
                c10 = 3;
                return { value: "JSON", done: null };
              }
            } catch (tmp44) {
              closure_7 = tmp44;
              if (0 === c8) {
                c10 = 3;
                throw tmp44;
              } else if (1 === tmp46) {
                c9 = 1;
              } else {
                c9 = 2;
              }
            }
          }
        })();
      });
      startSnapshotCapture(size, function() {
        return closure_0(...arguments);
      });
    }
  }
  stopSnapshotCapture() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const stopSnapshotCapture = voiceEngine.stopSnapshotCapture;
    if (stopSnapshotCapture != null) {
      stopSnapshotCapture();
    }
  }
  setSnapshotSource(useGraphicsCapture) {
    let id;
    let useGraphicsCaptureApiLevel;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.setSnapshotSource) {
      if (null != useGraphicsCapture) {
        ({ id, useGraphicsCaptureApiLevel } = useGraphicsCapture);
        useGraphicsCapture = useGraphicsCapture.useGraphicsCapture;
        const obj3 = /^window:\d+$/;
        const tmp4 = _objectWithoutProperties(useGraphicsCapture, closure_3);
        if (obj3.test(id)) {
          const setSnapshotSource = voiceEngine.setSnapshotSource;
          const obj2 = { id, graphicsCaptureApiLevel: useGraphicsCaptureApiLevel };
          const merged = Object.assign(tmp4);
          if (useGraphicsCaptureApiLevel == null) {
            let num = 0;
            if (useGraphicsCapture) {
              num = 1;
            }
            useGraphicsCaptureApiLevel = num;
          }
          setSnapshotSource(obj2);
        } else {
          const self = this;
          const logger = this.logger;
          const _HermesInternal = HermesInternal;
          logger.warn("setSnapshotSource: rejected " + id + "; only game windows can be snapshotted");
          voiceEngine.setSnapshotSource({ id: "" });
        }
      } else {
        voiceEngine.setSnapshotSource({ id: "" });
      }
    }
  }
  getSnapshotStats() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const getSnapshotStats = voiceEngine.getSnapshotStats;
    let snapshotStats;
    if (getSnapshotStats != null) {
      snapshotStats = getSnapshotStats();
    }
    if (snapshotStats == null) {
      snapshotStats = Promise.resolve(null);
    }
    return snapshotStats;
  }
  setClipsQualitySettings(arg0, arg1, arg2, arg3) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null == voiceEngine.applyClipsQualitySettings) {
      return false;
    } else {
      const result = voiceEngine.applyClipsQualitySettings(arg0, arg1, arg2);
      let rounded;
      if (null != arg3) {
        const _Math = Math;
        const _Math2 = Math;
        const _Math3 = Math;
        rounded = Math.round(6000 * Math.min(100, Math.max(10, arg3)) / 100);
      }
      const tmp3 = null != rounded && null != voiceEngine.applyClipsSettings;
      if (tmp3) {
        const obj2 = { bitrateKbps: rounded };
        voiceEngine.applyClipsSettings(obj2);
      }
      return true;
    }
  }
  setSoundshareSource(arg0, arg1, arg2) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    this.eachConnection((streamUserId) => {
      const tmp = closure_2 === constants.STREAM && streamUserId.streamUserId !== streamUserId.userId;
      if (!tmp) {
        streamUserId.setSoundshareSource(closure_0, closure_1);
      }
    }, arg2);
  }
  getDesktopSource() {
    const error = new Error("NO_STREAM");
    return reject(error);
  }
  getScreenPreviews(arg0, arg1, arg2) {
    _require = arg0;
    let closure_1 = arg1;
    let obj = require("inject");
    let voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.setPreviewsUseWgc) {
      let tmp = arg2;
      voiceEngine.setPreviewsUseWgc(arg2);
    }
    const promise = new Promise((fn) => {
      closure_0 = fn;
      let obj = inject;
      if (null != obj.getVoiceEngine().getScreenPreviews) {
        const tmpResult = inject;
        const voiceEngine = tmpResult.getVoiceEngine();
        const screenPreviews = voiceEngine.getScreenPreviews(closure_0, closure_1, (arr) => {
          closure_0(arr.map((item, index) => {
            const obj = { name: `Screen ${index}${1}` };
            const merged = Object.assign(item);
            return obj;
          }));
        });
      } else {
        fn([]);
      }
    });
    return promise;
  }
  setClipsModulePath(arg0) {
    const result = this.registerClipsRecordingEventHandler();
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsModulePath = voiceEngine.setClipsModulePath;
    if (setClipsModulePath != null) {
      setClipsModulePath(arg0);
    }
  }
  setClipsDataPath(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsDataPath = voiceEngine.setClipsDataPath;
    if (setClipsDataPath != null) {
      setClipsDataPath(arg0);
    }
  }
  setClipsSentryConfig(arg0, arg1, arg2) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsSentryConfig = voiceEngine.setClipsSentryConfig;
    if (setClipsSentryConfig != null) {
      setClipsSentryConfig(arg0, arg1, arg2);
    }
  }
  watchDeviceHardwareMutedChange(name) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (voiceEngine.setDeviceHardwareMutedChangeCallback != null) {
      const self = this;
      const result = setDeviceHardwareMutedChangeCallback(name, this.handleDeviceHardwareMutedChange);
    }
  }
  hasClipsV3Support() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    return null != voiceEngine.setClipsModulePath && null != voiceEngine.setClipsRecordingEnabled && null != voiceEngine.exportClipToFile;
  }
  registerClipsRecordingEventHandler() {
    const self = this;
    const obj = self(2142);
    const voiceEngine = obj.getVoiceEngine();
    const tmp = null == voiceEngine.setOnClipsRecordingEvent || self.clipsRecordingEventHandlerRegistered;
    if (!tmp) {
      self.clipsRecordingEventHandlerRegistered = true;
      const result = voiceEngine.setOnClipsRecordingEvent((arg0, arg1) => {
        let id;
        let soundshareId;
        const clipsRecordingEventContext = self.clipsRecordingEventContext;
        ({ id, soundshareId } = clipsRecordingEventContext);
        const logger = self.logger;
        const applicationName = clipsRecordingEventContext.applicationName;
        logger.info("Clips recording event: " + map1[arg0] + " received for stream " + id + " and sound " + soundshareId + ".");
        if (arg0 === map1.GoLiveEnded) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingRestartNeeded);
        } else if (arg0 === map1.Error) {
          const emit = obj.emit;
          let str2 = "Failed to set clips source in media engine";
          const ClipsInitFailure = MediaEngineEvent.MediaEngineEvent.ClipsInitFailure;
          if (null != arg1) {
            str2 = "Failed to set clips source in media engine";
            if ("" !== arg1) {
              str2 = arg1;
            }
          }
          emit(ClipsInitFailure, str2, applicationName);
        } else if (arg0 === map1.IdleShutdown) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsBridgeIdleShutdown);
        } else if (arg0 === map1.RecordingHealthy) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingHealthy);
        } else if (arg0 === map1.RecordingActive) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingReadyChanged, true);
        } else if (arg0 === map1.RecordingInactive) {
          self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingReadyChanged, false);
        } else {
          const tmp3 = arg0 !== map1.Ended && arg0 !== map1.StoppedByGoLive;
          if (!tmp3) {
            self.emit(MediaEngineEvent.MediaEngineEvent.ClipsRecordingEnded, id, soundshareId);
          }
        }
      });
    }
  }
  setClipsUIActive(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsUIActive = voiceEngine.setClipsUIActive;
    if (setClipsUIActive != null) {
      setClipsUIActive(arg0);
    }
  }
  setClipsV3MLEnabled(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsV3MLEnabled = voiceEngine.setClipsV3MLEnabled;
    if (setClipsV3MLEnabled != null) {
      setClipsV3MLEnabled(arg0);
    }
  }
  setClipsAudioModelOverride(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsAudioModelOverride = voiceEngine.setClipsAudioModelOverride;
    if (setClipsAudioModelOverride != null) {
      const result = setClipsAudioModelOverride(arg0);
    }
  }
  setClipsRecordingEnabled(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipsRecordingEnabled = voiceEngine.setClipsRecordingEnabled;
    if (setClipsRecordingEnabled != null) {
      const result = setClipsRecordingEnabled(arg0);
    }
  }
  setClipsCaptureOverrides(captureOverrides) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const applyClipsSettings = voiceEngine.applyClipsSettings;
    if (applyClipsSettings != null) {
      const obj2 = { captureOverrides };
      applyClipsSettings(obj2);
    }
  }
  setClipBufferLength(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setClipBufferLength = voiceEngine.setClipBufferLength;
    if (setClipBufferLength != null) {
      setClipBufferLength(arg0);
    }
  }
  getSystemSteadyClockNowMs() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const getSystemSteadyClockNowMs = voiceEngine.getSystemSteadyClockNowMs;
    let systemSteadyClockNowMs;
    if (getSystemSteadyClockNowMs != null) {
      systemSteadyClockNowMs = getSystemSteadyClockNowMs();
    }
    if (systemSteadyClockNowMs == null) {
      systemSteadyClockNowMs = null;
    }
    return systemSteadyClockNowMs;
  }
  saveClipEx(arg0) {
    _require = arg0;
    let obj = require("inject");
    let saveClipEx = obj.getVoiceEngine();
    const promise = new Promise((arg0, fn) => {
      let endMs;
      let filepath;
      let metadata;
      let startMs;
      let thumbnailMs;
      let trimEndMs;
      let trimStartMs;
      let userId;
      closure_0 = arg0;
      saveClipEx = fn;
      function onSuccess(duration, arg1, thumbnail, metadata) {
        let parsed;
        try {
          let str = "{}";
          const _JSON = JSON;
          if ("" !== arg1) {
            str = arg1;
          }
          parsed = parse(str);
        } catch (err) {
          parsed = {};
        }
        const obj = { duration, clipStats: parsed };
        const tmp3 = undefined !== thumbnail && thumbnail.length > 0;
        if (tmp3) {
          obj.thumbnail = thumbnail;
        }
        const tmp4 = undefined !== metadata && metadata.length > 0;
        if (tmp4) {
          obj.metadata = metadata;
        }
        return closure_0(obj);
      }
      function onFailure(arg0) {
        try {
          let str = "{}";
          const _JSON = JSON;
          if ("" !== arg0) {
            str = arg0;
          }
          return closure_1(parse(str));
        } catch (err) {
          return closure_1({ errorMessage: "clip save failed", errorAt: "unknown" });
        }
      }
      let obj = saveClipEx;
      if (null == saveClipEx.saveClipEx) {
        let tmp5;
        let tmp3 = closure_0;
        ({ filepath, metadata, thumbnailMs, startMs, endMs, trimStartMs, trimEndMs, userId } = closure_0);
        let tmp4 = null != userId;
        if (tmp4) {
          tmp5 = null == obj.saveClipForUser && null == obj.saveClipForUserWithTime;
        } else {
          tmp5 = null == obj.setClipBufferLength;
          if (!tmp5) {
            tmp5 = null == obj.saveClip && null == obj.saveClipWithTime;
          }
        }
        if (tmp5) {
          let str = "unsupported";
          fn("unsupported");
        } else {
          function onLegacySuccess(arg0, arg1, arg2) {
            return onSuccess(arg0, arg2, arg1, undefined);
          }
          function onLegacyTimeSuccess(arg0, arg1, arg2) {
            return onSuccess(arg0, arg1, undefined, arg2);
          }
          if (tmp4) {
            if (null != obj.saveClipForUserWithTime) {
              const saveClipForUserWithTime = obj.saveClipForUserWithTime;
              if (startMs == null) {
                startMs = null;
              }
              if (endMs == null) {
                endMs = null;
              }
              if (trimStartMs == null) {
                trimStartMs = null;
              }
              if (trimEndMs == null) {
                trimEndMs = null;
              }
              const result = saveClipForUserWithTime(userId, filepath, metadata, startMs, endMs, trimStartMs, trimEndMs, onLegacyTimeSuccess, onFailure, thumbnailMs);
            } else {
              const saveClipForUser = obj.saveClipForUser;
              const obj3 = inject;
              if (obj3.supportsFeature(constants.CLIPS_THUMBNAIL)) {
                if (saveClipForUser != null) {
                  saveClipForUser(userId, filepath, metadata, onLegacySuccess, onFailure, thumbnailMs);
                }
              } else if (saveClipForUser != null) {
                saveClipForUser(userId, filepath, metadata, onLegacySuccess, onFailure);
              }
            }
          } else if (null != obj.saveClipWithTime) {
            let tmp11 = startMs;
            const saveClipWithTime = obj.saveClipWithTime;
            if (startMs == null) {
              tmp11 = null;
            }
            let tmp12 = endMs;
            if (endMs == null) {
              tmp12 = null;
            }
            let tmp13 = trimStartMs;
            if (trimStartMs == null) {
              tmp13 = null;
            }
            let tmp14 = trimEndMs;
            if (trimEndMs == null) {
              tmp14 = null;
            }
            saveClipWithTime(filepath, metadata, tmp11, tmp12, tmp13, tmp14, onLegacyTimeSuccess, onFailure, thumbnailMs);
          } else {
            const saveClip = obj.saveClip;
            const obj2 = inject;
            if (obj2.supportsFeature(constants.CLIPS_THUMBNAIL)) {
              if (saveClip != null) {
                saveClip(filepath, metadata, onLegacySuccess, onFailure, thumbnailMs);
              }
            } else if (saveClip != null) {
              saveClip(filepath, metadata, onLegacySuccess, onFailure);
            }
          }
        }
      } else {
        obj.saveClipEx(closure_0, onSuccess, onFailure);
      }
    });
    return promise;
  }
  updateClipMetadata(arg0, arg1) {
    let rejectResult;
    let closure_0 = arg0;
    let closure_1 = arg1;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null == voiceEngine.updateClipMetadata) {
      rejectResult = Promise.reject("unsupported");
    } else {
      const self = this;
      const self2 = this;
      rejectResult = new Promise((arg0, arg1) => {
        voiceEngine.updateClipMetadata(closure_0, closure_1, arg0, arg1);
      });
    }
    return rejectResult;
  }
  saveScreenshot(arg0, arg1, arg2, arg3, arg4) {
    let rejectResult;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    closure_3 = arg3;
    let closure_4 = arg4;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null == voiceEngine.saveScreenshot) {
      let tmp4 = globalThis;
      let str = "unsupported";
      rejectResult = Promise.reject("unsupported");
    } else {
      let tmp2 = globalThis;
      const self = this;
      const self2 = this;
      rejectResult = new Promise((arg0, arg1) => {
        closure_0 = arg0;
        let str = closure_3;
        const saveScreenshot = voiceEngine.saveScreenshot;
        const tmp2 = closure_0;
        const tmp3 = closure_1;
        if (closure_3 == null) {
          str = "";
        }
        let num = closure_4;
        const tmp4 = closure_2;
        if (closure_4 == null) {
          num = 0;
        }
        saveScreenshot(tmp2, tmp3, str, tmp4, num, (arg0) => {
          closure_0(Buffer.from(arg0));
        }, arg1);
      });
    }
    return rejectResult;
  }
  setClipsPerfMonitoring(arg0, arg1, arg2) {
    let rejectResult;
    const obj = inject;
    const setClipsPerfMonitoring = obj.getVoiceEngine().setClipsPerfMonitoring;
    if (null == setClipsPerfMonitoring) {
      rejectResult = Promise.reject("unsupported");
    } else {
      rejectResult = setClipsPerfMonitoring(arg0, arg1, arg2);
    }
    return rejectResult;
  }
  exportClipToFile(arg0, arg1, arg2) {
    let rejectResult;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let obj = inject;
    const exportClipToFile = obj.getVoiceEngine().exportClipToFile;
    if (null == exportClipToFile) {
      rejectResult = Promise.reject("unsupported");
    } else {
      const tmp = globalThis;
      const self = this;
      const self2 = this;
      rejectResult = new Promise((arg0, arg1) => {
        closure_0 = arg0;
        closure_1 = arg1;
        exportClipToFile(closure_0, closure_1, closure_2, (filepath, arg1) => {
          if (typeof filepath === "string") {
            const obj = { filepath, formattedForUpload: true === arg1 };
            closure_0(obj);
          } else {
            closure_1("unsupported: native exportClipToFile returned non-string");
          }
        }, arg1);
      });
    }
    return rejectResult;
  }
  getWindowPreviews(arg0, arg1, arg2) {
    _require = arg0;
    let closure_1 = arg1;
    let obj = require("inject");
    let voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.setPreviewsUseWgc) {
      let tmp = arg2;
      voiceEngine.setPreviewsUseWgc(arg2);
    }
    const promise = new Promise((fn) => {
      closure_0 = fn;
      const obj = inject;
      if (null != obj.getVoiceEngine().getWindowPreviews) {
        const tmpResult = inject;
        const voiceEngine = tmpResult.getVoiceEngine();
        const windowPreviews = voiceEngine.getWindowPreviews(closure_0, closure_1, (arg0) => {
          closure_0(arg0);
        });
      } else {
        fn([]);
      }
    });
    return promise;
  }
  getSingleWindowPreview(arg0, arg1, arg2, arg3) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    closure_3 = arg3;
    return (async () => {
      let c1;
      let tmp;
      const obj9 = tmp(c2[9]);
      const voiceEngine = obj9.getVoiceEngine();
      if (null != voiceEngine.setPreviewsUseWgc) {
        voiceEngine.setPreviewsUseWgc(closure_3);
      }
      const tmp19Result = tmp(c2[9]);
      if (null == tmp19Result.getVoiceEngine().getSingleWindowPreview) {
        return null;
      }
      const tmp19Result2 = tmp(c2[9]);
      const voiceEngine1 = tmp19Result2.getVoiceEngine();
      tmp = await voiceEngine1.getSingleWindowPreview(tmp, closure_1, closure_2);
      let first = null;
      if (tmp.length > 0) {
        first = tmp[0];
      }
      return first;
    })();
  }
  setAudioSubsystem(arg0) {
    const obj = inject;
    if (null != obj.getVoiceEngine().setAudioSubsystem) {
      const tmpResult = inject;
      const voiceEngine = tmpResult.getVoiceEngine();
      voiceEngine.setAudioSubsystem(arg0);
    }
  }
  setOffloadAdmControls(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.setOffloadAdmControls) {
      const result = voiceEngine.setOffloadAdmControls(arg0);
    }
  }
  updateFieldTrial(arg0, arg1) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const updateFieldTrial = voiceEngine.updateFieldTrial;
    if (updateFieldTrial != null) {
      updateFieldTrial(arg0, arg1);
    }
  }
  queueAudioSubsystem(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.queueAudioSubsystem) {
      voiceEngine.queueAudioSubsystem(arg0);
    } else {
      const self = this;
      this.setAudioSubsystem(arg0);
    }
  }
  getAudioSubsystem() {
    return this.audioSubsystem;
  }
  getAudioLayer() {
    return this.audioLayer;
  }
  getDebugLogging() {
    let debugLogging = this.supports(constants3.DEBUG_LOGGING);
    if (debugLogging) {
      const obj = inject;
      const voiceEngine = obj.getVoiceEngine();
      debugLogging = voiceEngine.getDebugLogging();
    }
    return debugLogging;
  }
  setDebugLogging(arg0) {
    if (this.supports(constants3.DEBUG_LOGGING)) {
      const obj = inject;
      const voiceEngine = obj.getVoiceEngine();
      voiceEngine.setDebugLogging(arg0);
    }
  }
  setLoopback(arg0, arg1) {
    let automaticGainControlConfig;
    let automaticGainControlConfig2;
    let enabled;
    let enabled1;
    let tmp = arg0;
    const obj = inject;
    if (null != obj.getVoiceEngine().setLoopback) {
      const tmp2Result = inject;
      const voiceEngine = tmp2Result.getVoiceEngine();
      const obj2 = { echoCancellation: null, noiseSuppression: null, automaticGainControl: enabled, automaticGainControlConfig: null, noiseCancellation: null, noiseCancellationDuringProcessing: null };
      ({ echoCancellation: obj3.echoCancellation, noiseSuppression: obj3.noiseSuppression, automaticGainControlConfig } = arg1);
      enabled = undefined;
      const setLoopback = voiceEngine.setLoopback;
      if (automaticGainControlConfig != null) {
        enabled = automaticGainControlConfig.enabled;
      }
      ({ automaticGainControlConfig: obj3.automaticGainControlConfig, noiseCancellation: obj3.noiseCancellation, noiseCancellationDuringProcessing: obj3.noiseCancellationDuringProcessing } = arg1);
      setLoopback(tmp, obj2);
    }
    const self = this;
    const tmp2Result4 = inject;
    if (null != tmp2Result4.getVoiceEngine().setEmitVADLevel2) {
      const tmp2Result5 = inject;
      const voiceEngine1 = tmp2Result5.getVoiceEngine();
      const setEmitVADLevel2 = voiceEngine1.setEmitVADLevel2;
      if (!tmp) {
        tmp = self.listenerCount(tmp2(5633).MediaEngineEvent.VoiceActivity) > 0;
      }
      setEmitVADLevel2(tmp);
    } else {
      const tmp2Result6 = inject;
      const voiceEngine2 = tmp2Result6.getVoiceEngine();
      let tmp7 = tmp;
      const setEmitVADLevel = voiceEngine2.setEmitVADLevel;
      if (!tmp) {
        tmp7 = self.listenerCount(tmp2(5633).MediaEngineEvent.VoiceActivity) > 0;
      }
      const obj4 = { echoCancellation: null, noiseSuppression: null, automaticGainControl: enabled1, noiseCancellation: null, noiseCancellationDuringProcessing: null };
      ({ echoCancellation: obj5.echoCancellation, noiseSuppression: obj5.noiseSuppression, automaticGainControlConfig: automaticGainControlConfig2 } = arg1);
      enabled1 = undefined;
      if (automaticGainControlConfig2 != null) {
        enabled1 = automaticGainControlConfig2.enabled;
      }
      ({ noiseCancellation: obj5.noiseCancellation, noiseCancellationDuringProcessing: obj5.noiseCancellationDuringProcessing } = arg1);
      setEmitVADLevel(tmp7, tmp, obj4);
    }
  }
  getLoopback() {
    return false;
  }
  getCodecSurvey() {
    let resolved;
    let self = this;
    if (null != this.codecSurvey) {
      resolved = Promise.resolve(tmp.codecSurvey);
    } else {
      self = this;
      let self2 = this;
      resolved = new Promise(function(arg0, fn) {
        let closure_0 = arg0;
        const obj = self(dependencyMap[9]);
        const voiceEngine = obj.getVoiceEngine();
        if (null != voiceEngine.getCodecSurvey) {
          const codecSurvey = voiceEngine.getCodecSurvey((codecSurvey) => {
            self.codecSurvey = codecSurvey;
            closure_0(codecSurvey);
          });
        } else {
          const _Error = Error;
          self = this;
          const self2 = this;
          const error = new Error("getCodecSurvey is not implemented.");
          fn(error);
        }
      });
    }
    return resolved;
  }
  writeAudioDebugState() {
    const promise = new Promise(function(fn, fn2) {
      const obj = require("inject");
      const writeAudioDebugState = obj.getVoiceEngine().writeAudioDebugState;
      if (null != writeAudioDebugState) {
        writeAudioDebugState();
        fn();
      } else {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Audio debug state is not supported.");
        fn2(error);
      }
    });
    return promise;
  }
  startAecDump() {

  }
  stopAecDump() {

  }
  setAecDump(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setAecDump = voiceEngine.setAecDump;
    if (setAecDump != null) {
      setAecDump(arg0);
    }
  }
  startRecordingRawSamples(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const startRecordingRawSamples = voiceEngine.startRecordingRawSamples;
    if (startRecordingRawSamples != null) {
      const result = startRecordingRawSamples(arg0);
    }
  }
  stopRecordingRawSamples() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const stopRecordingRawSamples = voiceEngine.stopRecordingRawSamples;
    if (stopRecordingRawSamples != null) {
      const result = stopRecordingRawSamples();
    }
  }
  processBatchAudioFiles(arg0, arg1, arg2, arg3) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const processBatchAudioFiles = voiceEngine.processBatchAudioFiles;
    if (processBatchAudioFiles != null) {
      const result = processBatchAudioFiles(arg0, arg1, arg2, arg3);
    }
  }
  cancelBatchAudioProcessing() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const cancelBatchAudioProcessing = voiceEngine.cancelBatchAudioProcessing;
    if (cancelBatchAudioProcessing != null) {
      const result = cancelBatchAudioProcessing();
    }
  }
  rankRtcRegions(arg0) {
    let closure_0 = arg0;
    const promise = new Promise(function(arg0, fn) {
      closure_0 = arg0;
      const obj = inject;
      const rankRtcRegions = obj.getVoiceEngine().rankRtcRegions;
      if (null != rankRtcRegions) {
        rankRtcRegions(closure_0, (arg0) => closure_0(arg0));
      } else {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("RTC region latency test is not supported.");
        fn(error);
      }
    });
    return promise;
  }
  createReplayConnection(arg0, arg1) {
    const self = this;
    let obj = ConnectionDefault;
    const replay = obj.createReplay(arg0, arg1);
    let tmp2 = null;
    if (null != replay) {
      replay.on(self(5641).BaseConnectionEvent.Destroy, (arg0) => {
        const connections = self.connections;
        connections.delete(arg0);
        if (self.connectionsEmpty()) {
          const obj = inject;
          obj.setProcessPriority(constants.NORMAL);
        }
      });
      let connections = self.connections;
      connections.add(replay);
      const obj3 = self(2142);
      obj3.setProcessPriority(constants.HIGH);
      self.emit(self(5633).MediaEngineEvent.Connection, replay);
      tmp2 = replay;
    }
    return tmp2;
  }
  setOnVideoContainerResized(onContainerResized) {
    VideoDefault.onContainerResized = onContainerResized;
  }
  setMaxSyncDelayOverride(arg0) {
    const obj = inject;
    const setMaxSyncDelayOverride = obj.getVoiceEngine().setMaxSyncDelayOverride;
    if (null != setMaxSyncDelayOverride) {
      const result = setMaxSyncDelayOverride(arg0);
    }
  }
  applyMediaFilterSettings(arg0) {
    let applyMediaFilterSettings;
    let applyMediaFilterSettingsWithCallback;
    let resolved;
    let closure_0 = arg0;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    ({ applyMediaFilterSettings, applyMediaFilterSettingsWithCallback } = voiceEngine);
    if (null != applyMediaFilterSettingsWithCallback) {
      const self = this;
      const self2 = this;
      resolved = new Promise((arg0) => {
        applyMediaFilterSettingsWithCallback(closure_0, arg0);
      });
    } else {
      if (null != applyMediaFilterSettings) {
        const result = applyMediaFilterSettings(arg0);
      }
      resolved = Promise.resolve();
    }
    return resolved;
  }
  startLocalAudioRecording(arg0) {
    let closure_0 = arg0;
    const promise = new Promise(function(arg0, fn) {
      closure_0 = arg0;
      let closure_1 = fn;
      const obj = inject;
      const startLocalAudioRecording = obj.getVoiceEngine().startLocalAudioRecording;
      if (null != startLocalAudioRecording) {
        const result = startLocalAudioRecording(closure_0, function(arg0) {
          const tmp = arg0;
          if (tmp) {
            closure_0();
          } else {
            const _Error = Error;
            const self = this;
            const self2 = this;
            const error = new Error("Failed to start local audio recording.");
            closure_1(error);
          }
        });
      } else {
        let tmp = globalThis;
        let _Error = Error;
        let self = this;
        let self2 = this;
        let error = new Error("startLocalAudioRecording is not supported.");
        fn(error);
      }
    });
    return promise;
  }
  stopLocalAudioRecording(arg0) {
    let closure_0 = arg0;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const stopLocalAudioRecording = voiceEngine.stopLocalAudioRecording;
    if (stopLocalAudioRecording != null) {
      const result = stopLocalAudioRecording((arg0, arg1) => {
        closure_0(arg0, arg1);
      });
    }
    let tmp5 = this.listenerCount(tmp(5633).MediaEngineEvent.VoiceActivity) > 0;
    if (tmp5) {
      const tmpResult = inject;
      tmp5 = null != tmpResult.getVoiceEngine().setEmitVADLevel2;
    }
    if (tmp5) {
      const tmpResult2 = inject;
      const voiceEngine1 = tmpResult2.getVoiceEngine();
      voiceEngine1.setEmitVADLevel2(true);
    }
  }
  startMicrophoneStream(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (voiceEngine.setMicrophoneStreamCallback != null) {
      const result = setMicrophoneStreamCallback(arg0);
    }
    const tmpResult = inject;
    const voiceEngine1 = tmpResult.getVoiceEngine();
    const startMicrophoneStream = voiceEngine1.startMicrophoneStream;
    if (startMicrophoneStream != null) {
      const result1 = startMicrophoneStream();
    }
  }
  stopMicrophoneStream() {
    const promise = new Promise((fn) => {
      const obj = require("inject");
      const stopMicrophoneStream = obj.getVoiceEngine().stopMicrophoneStream;
      if (null != stopMicrophoneStream) {
        stopMicrophoneStream(fn);
      } else {
        fn();
      }
    });
    return promise;
  }
  setHasFullbandPerformance(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setHasFullbandPerformance = voiceEngine.setHasFullbandPerformance;
    if (setHasFullbandPerformance != null) {
      const result = setHasFullbandPerformance(arg0);
    }
  }
  setNcModels(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setNcModels = voiceEngine.setNcModels;
    if (setNcModels != null) {
      setNcModels(arg0);
    }
  }
  getSupportedSecureFramesProtocolVersion() {
    const obj = inject;
    let num = obj.getVoiceEngine().SupportedSecureFramesProtocolVersion;
    if (num == null) {
      num = 0;
    }
    return num;
  }
  getSupportedBandwidthEstimationExperiments(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const getSupportedBandwidthEstimationExperiments = voiceEngine.getSupportedBandwidthEstimationExperiments;
    if (getSupportedBandwidthEstimationExperiments != null) {
      const supportedBandwidthEstimationExperiments = getSupportedBandwidthEstimationExperiments(arg0);
    }
  }
  getMLSSigningKey(arg0, arg1) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const promise = new Promise(function(arg0, fn) {
      closure_0 = arg0;
      let obj = inject;
      const voiceEngine = obj.getVoiceEngine();
      if (null != voiceEngine.getMLSSigningKey) {
        const mLSSigningKey = voiceEngine.getMLSSigningKey(closure_0, closure_1, (key, signature) => {
          const obj = { key, signature };
          return closure_0(obj);
        });
      } else {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("NOT_IMPLEMENTED");
        fn(error);
      }
    });
    return promise;
  }
  generateDavePairwiseFingerprint(arg0, arg1, arg2, arg3, arg4) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    closure_3 = arg3;
    let closure_4 = arg4;
    const promise = new Promise(function(arg0, fn) {
      closure_0 = arg0;
      closure_1 = fn;
      const obj = inject;
      const voiceEngine = obj.getVoiceEngine();
      if (null != voiceEngine.generateDavePairwiseFingerprint) {
        const _Uint8Array = Uint8Array;
        const self3 = this;
        const self4 = this;
        const generateDavePairwiseFingerprint = voiceEngine.generateDavePairwiseFingerprint;
        const uint8Array = new Uint8Array(closure_1);
        const _Uint8Array2 = Uint8Array;
        const self5 = this;
        const self6 = this;
        const uint8Array1 = new Uint8Array(closure_3);
        const davePairwiseFingerprint = generateDavePairwiseFingerprint(closure_0, uint8Array, closure_2, uint8Array1, closure_4, function(byteLength) {
          if (0 === byteLength.byteLength) {
            const _Error = Error;
            const self = this;
            const self2 = this;
            const error = new Error("Native pairwise fingerprint generation failed");
            closure_1(error);
          } else {
            closure_0(byteLength);
          }
        });
      } else {
        let _Error = Error;
        let self = this;
        let self2 = this;
        let error = new Error("NOT_IMPLEMENTED");
        fn(error);
      }
    });
    return promise;
  }
  setSidechainCompression(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setSidechainCompression = voiceEngine.setSidechainCompression;
    if (setSidechainCompression != null) {
      const result = setSidechainCompression(arg0);
    }
  }
  setSidechainCompressionStrength(arg0) {
    const diff = 100 - arg0;
    const sum = unpackModuleId + (React4 - unpackModuleId) * diff / 100;
    const sum1 = authStore + (metroImportAll - authStore) * diff / 100;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const applySidechainCompressionSettings = voiceEngine.applySidechainCompressionSettings;
    if (applySidechainCompressionSettings != null) {
      const obj2 = { threshold: sum, ratio: sum1 };
      const result = applySidechainCompressionSettings(obj2);
    }
  }
  setVoiceSampleRateCap(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setVoiceSampleRateCap = voiceEngine.setVoiceSampleRateCap;
    if (setVoiceSampleRateCap != null) {
      const result = setVoiceSampleRateCap(arg0);
    }
  }
  setVoiceChannelCountCap(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setVoiceChannelCountCap = voiceEngine.setVoiceChannelCountCap;
    if (setVoiceChannelCountCap != null) {
      const result = setVoiceChannelCountCap(arg0);
    }
  }
  setNativeDesktopVideoSourcePickerActive(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const setNativeDesktopVideoSourcePickerActive = voiceEngine.setNativeDesktopVideoSourcePickerActive;
    if (setNativeDesktopVideoSourcePickerActive != null) {
      const result = setNativeDesktopVideoSourcePickerActive(arg0);
    }
  }
  presentNativeScreenSharePicker(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const presentNativeScreenSharePicker = voiceEngine.presentNativeScreenSharePicker;
    if (presentNativeScreenSharePicker != null) {
      let str = arg0;
      if (arg0 == null) {
        str = "";
      }
      const result = presentNativeScreenSharePicker(str);
    }
  }
  releaseNativeDesktopVideoSourcePickerStream() {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const releaseNativeDesktopVideoSourcePickerStream = voiceEngine.releaseNativeDesktopVideoSourcePickerStream;
    if (releaseNativeDesktopVideoSourcePickerStream != null) {
      const result = releaseNativeDesktopVideoSourcePickerStream();
    }
  }
  getSystemMicrophoneMode() {
    return (async () => {
      let c1;
      let c2;
      let systemMicrophoneMode;
      const obj3 = require("inject");
      const voiceEngine = obj3.getVoiceEngine();
      const getSystemMicrophoneMode = voiceEngine.getSystemMicrophoneMode;
      if (getSystemMicrophoneMode != null) {
        systemMicrophoneMode = getSystemMicrophoneMode();
      }
      let value = await systemMicrophoneMode;
      if (arg1 == null) {
        value = "";
      }
      return value;
    })();
  }
  showSystemCaptureConfigurationUI(arg0) {
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    const showSystemCaptureConfigurationUI = voiceEngine.showSystemCaptureConfigurationUI;
    if (showSystemCaptureConfigurationUI != null) {
      const result = showSystemCaptureConfigurationUI(arg0);
    }
  }
  fetchAsyncResources() {
    return Promise.resolve();
  }
  getDeviceOSVolume(arg0) {
    let closure_0 = arg0;
    return (async () => {
      let c1;
      let deviceOSVolume;
      let v3;
      const obj3 = c0(dependencyMap[9]);
      const voiceEngine = obj3.getVoiceEngine();
      const getDeviceOSVolume = voiceEngine.getDeviceOSVolume;
      if (getDeviceOSVolume != null) {
        deviceOSVolume = getDeviceOSVolume(closure_0);
      }
      await deviceOSVolume;
      return arg1;
    })();
  }
  getDeviceOSMuted(arg0) {
    let closure_0 = arg0;
    return (async () => {
      let c1;
      let deviceOSMuted;
      let v3;
      const obj3 = c0(dependencyMap[9]);
      const voiceEngine = obj3.getVoiceEngine();
      const getDeviceOSMuted = voiceEngine.getDeviceOSMuted;
      if (getDeviceOSMuted != null) {
        deviceOSMuted = getDeviceOSMuted(closure_0);
      }
      await deviceOSMuted;
      return arg1;
    })();
  }
  getDeviceAudioEffects(arg0) {
    let deviceAudioEffects;
    const obj = inject;
    const voiceEngine = obj.getVoiceEngine();
    if (null != voiceEngine.getDeviceAudioEffects) {
      deviceAudioEffects = voiceEngine.getDeviceAudioEffects(arg0);
    } else {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Device audio effect querying not supported");
      deviceAudioEffects = reject(error);
    }
    return deviceAudioEffects;
  }
  emitCurrentDevices(deviceChangeGeneration) {
    let closure_0 = deviceChangeGeneration;
    const self = this;
    return (async (arg0, value) => {
      let closure_0;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let tmp;
          let closure_1;
          let closure_2;
          let closure_4;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              tmp = undefined;
              closure_1 = undefined;
              closure_2 = undefined;
              closure_3 = undefined;
              closure_4 = undefined;
              const items = [self.getAudioInputDevices(), self.getAudioOutputDevices(), self.getVideoInputDevices()];
              c2 = 1;
              c3 = 1;
              const obj4 = { value: all(items), done: false };
              return obj4;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            tmp = value;
            closure_1 = _slicedToArray(tmp, 3);
            closure_2 = closure_1[0];
            closure_3 = closure_1[1];
            closure_4 = closure_1[2];
            if (closure_129_0 === closure_129_1.deviceChangeGeneration) {
              closure_129_1.emit(tmp(c2[10]).MediaEngineEvent.DeviceChange, closure_2, closure_3, closure_4);
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          c3 = 3;
          throw tmp16;
        }
      }
    })();
  }
  watchdogTick() {
    const self = this;
    _require = false;
    let obj = require("inject");
    const voiceEngine = obj.getVoiceEngine();
    voiceEngine.pingVoiceThread(() => {
      c0 = true;
      self.consecutiveWatchdogFailures = 0;
    });
    const timerId = setTimeout(() => {
      const tmp = c0;
      if (!tmp) {
        const sum = self.consecutiveWatchdogFailures + 1;
        self.consecutiveWatchdogFailures = sum;
        const obj = self;
        if (sum > 1) {
          obj.emit(MediaEngineEvent.MediaEngineEvent.WatchdogTimeout);
        }
      }
      self.watchdogTick();
    }, closure_20);
  }
  connectionsEmpty() {
    return 0 === this.connections.size;
  }
}
const prototype = MediaEngineNative.prototype;
let size = size_mod;
let result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/index.tsx");

export default MediaEngineNative;
