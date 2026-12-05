// Module ID: 21035
// Function ID: 21036
// Name: AVErrorAnalytics
// Dependencies: [32, 5443, 5445, 5616, 5067, 2136, 5428, 5524, 5121, 5792, 1071, 5430, 5622, 5797, 5912, 12, 5625, 5535, 1375, 5587, 5224, 1258, 2]
// Exports: sendAVErrorAnalyticsEvent

// Module 21035 (AVErrorAnalytics)
import Constants2 from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import ProcessUtilsDefault from "ProcessUtils" /* 1375 */;
import CrossPlatformNativeUtilsDefault from "CrossPlatformNativeUtils" /* 5224 */;
import SystemAnalyticsStore from "SystemAnalyticsStore" /* 5445 */;
import WindowVisibilityVideoManager2 from "WindowVisibilityVideoManager" /* 5535 */;
import sanitizeAudioDeviceHardwareIdDefault from "sanitizeAudioDeviceHardwareId" /* 5587 */;
import VideoQualityStats from "VideoQualityStats" /* 5625 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import MediaEngineStatsStore from "MediaEngineStatsStore" /* 5443 */;
import ApplicationStreamingSettingsStore from "ApplicationStreamingSettingsStore" /* 5616 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import MediaEngineStore from "MediaEngineStore" /* 2136 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5428 */;
import RTCRegionStore from "RTCRegionStore" /* 5524 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5121 */;
import StreamRTCConnectionStore from "StreamRTCConnectionStore" /* 5792 */;
import Constants from "Constants" /* 5430 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, cpu_brand;

let closure_14;
let closure_15;
function getCurrentScreenshareCaptureMethod(mediaEngineConnectionId) {
  let tmp23;
  const connectionStats = MediaEngineStatsStore.getConnectionStats(mediaEngineConnectionId);
  const lastConnectionStats = MediaEngineStatsStore.getLastConnectionStats(mediaEngineConnectionId);
  if (null != connectionStats) {
    if (null != lastConnectionStats) {
      const obj = {};
      const items = ["videohookFrames", "hybridDxgiFrames", "hybridGdiFrames", "hybridVideohookFrames", "hybridGraphicsCaptureFrames", "hybridGdiBitBltFrames", "hybridGdiPrintWindowFrames", "quartzFrames", "screenCaptureKitFrames"];
      const iter = items[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp6 = nextResult;
        let screenshare = lastConnectionStats.stats.screenshare;
        let num;
        if (screenshare != null) {
          num = screenshare[tmp6];
        }
        if (num == null) {
          num = 0;
        }
        let screenshare2 = connectionStats.stats.screenshare;
        let num2;
        let tmp8 = num;
        if (screenshare2 != null) {
          num2 = screenshare2[tmp6];
        }
        if (num2 == null) {
          num2 = 0;
        }
        obj[tmp6] = num2 - tmp8;
        continue;
      }
      let num3 = -1;
      let tmp12 = null;
      const _Object = Object;
      const entries = Object.entries(obj);
      const tmp16 = entries[Symbol.iterator]();
      while (tmp16 !== undefined) {
        [, tmp23] = tmp18;
        if (tmp23 > num3) {
          num3 = tmp23;
          tmp12 = tmp22;
        }
        continue;
      }
      let tmp26 = null;
      if (num3 > 0) {
        tmp26 = tmp12;
      }
      return tmp26;
    }
  }
  return null;
}
const getSystemAnalyticsInfo = SystemAnalyticsStore.getSystemAnalyticsInfo;
const AnalyticEvents = Constants2.AnalyticEvents;
({ MediaEngineContextTypes: closure_14, SIMULCAST_HQ_QUALITY: closure_15 } = Constants);
const result = size.fileFinishedImporting("modules/errors/av_errors/AVErrorAnalytics.tsx");

export function sendAVErrorAnalyticsEvent(error, context) {
  let closure_23;
  let closure_24;
  let closure_25;
  let closure_26;
  let closure_27;
  let closure_28;
  let closure_4;
  let errorInfo;
  let errorMessage;
  let inboundStats;
  let tmp34;
  let videoEncoder;
  _require = error;
  let tmp2 = errorInfo;
  const obj = require("AVError");
  errorInfo = obj.getErrorInfo(error);
  let channelId;
  const voiceChannelId = videoEncoder.getVoiceChannelId();
  if ("channelId" in context) {
    channelId = context.channelId;
  }
  if (channelId == null) {
    channelId = voiceChannelId;
  }
  if (channelId == null) {
    channelId = null;
  }
  const channel = errorMessage.getChannel(channelId);
  let streamKey;
  if ("streamKey" in context) {
    streamKey = context.streamKey;
  }
  let mediaContext;
  if ("mediaContext" in context) {
    mediaContext = context.mediaContext;
  }
  let underlyingError;
  if ("underlyingError" in context) {
    underlyingError = context.underlyingError;
  }
  errorMessage = undefined;
  if ("errorMessage" in context) {
    errorMessage = context.errorMessage;
  }
  let mediaSessionId;
  if ("mediaSessionId" in context) {
    mediaSessionId = context.mediaSessionId;
  }
  let rtcConnectionId;
  if ("rtcConnectionId" in context) {
    rtcConnectionId = context.rtcConnectionId;
  }
  let videoCodec;
  if ("videoCodec" in context) {
    videoCodec = context.videoCodec;
  }
  videoEncoder = undefined;
  if ("videoEncoder" in context) {
    videoEncoder = context.videoEncoder;
  }
  let videoDecoder;
  if ("videoDecoder" in context) {
    videoDecoder = context.videoDecoder;
  }
  let prop;
  if ("audioCaptureSampleRateMismatchPercent" in context) {
    prop = context.audioCaptureSampleRateMismatchPercent;
  }
  let audioInputDeviceName;
  if ("audioInputDeviceName" in context) {
    audioInputDeviceName = context.audioInputDeviceName;
  }
  let prop1;
  if ("audioOutputDeviceName" in context) {
    prop1 = context.audioOutputDeviceName;
  }
  let prop2 = null;
  if ("audioInputDeviceHardwareId" in context) {
    prop2 = context.audioInputDeviceHardwareId;
  }
  let prop3 = null;
  if ("audioOutputDeviceHardwareId" in context) {
    prop3 = context.audioOutputDeviceHardwareId;
  }
  let videoDeviceName;
  if ("videoDeviceName" in context) {
    videoDeviceName = context.videoDeviceName;
  }
  let userId;
  if ("userId" in context) {
    userId = context.userId;
  }
  let prop4;
  if ("voiceProcessingErrorDetails" in context) {
    prop4 = context.voiceProcessingErrorDetails;
  }
  let decodeStreamKeyResult = null;
  if (null != streamKey) {
    const tmpResult = require("StreamKeyUtils");
    decodeStreamKeyResult = tmpResult.decodeStreamKey(streamKey);
  }
  let rTCConnection = null;
  if (null != streamKey) {
    rTCConnection = videoDecoder.getRTCConnection(streamKey);
  }
  let rTCConnection1 = rTCConnection;
  if (null == streamKey) {
    let tmp26 = rtcConnectionId;
    rTCConnection1 = rtcConnectionId.getRTCConnection();
  }
  let tmp27 = null;
  if (null != streamKey) {
    let streamApplication;
    if (rTCConnection != null) {
      let analyticsContext = rTCConnection.analyticsContext;
      if (analyticsContext != null) {
        streamApplication = analyticsContext.streamApplication;
      }
    }
    tmp27 = streamApplication;
  }
  const state = underlyingError.getState();
  ({ resolution: closure_23, fps: closure_24 } = state);
  const tmpResult2 = require("GameAnalyticsUtils");
  const runningGameAnalytics = tmpResult2.getRunningGameAnalytics(tmp27);
  ({ gameName: closure_25, gameId: closure_26, exe: closure_27, distributor: closure_28 } = runningGameAnalytics);
  const isErrorOutbound = errorInfo.isErrorOutbound;
  if (mediaContext == null) {
    mediaContext = audioInputDeviceName.DEFAULT;
  }
  if (null != decodeStreamKeyResult) {
    userId = decodeStreamKeyResult.ownerId;
  }
  if (null != rTCConnection) {
    let voiceParticipantType;
    if (rTCConnection != null) {
      voiceParticipantType = rTCConnection.getVoiceParticipantType();
    }
    let str = voiceParticipantType;
  } else {
    str = "receiver";
    if (isErrorOutbound) {
      str = "sender";
    }
  }
  let mediaEngineConnectionId;
  if (rTCConnection1 != null) {
    mediaEngineConnectionId = rTCConnection1.getMediaEngineConnectionId();
  }
  if (mediaEngineConnectionId == null) {
    mediaEngineConnectionId = null;
  }
  if (null != streamKey) {
    if (null != decodeStreamKeyResult) {
      let tmp39 = rTCConnection1 == null;
      if (isErrorOutbound) {
        let found;
        if (!tmp39) {
          const outboundStats = rTCConnection1.getOutboundStats();
          if (outboundStats != null) {
            found = outboundStats.find((quality) => quality.quality === prop1);
          }
        }
        inboundStats = found;
      } else if (!tmp39) {
        inboundStats = rTCConnection1.getInboundStats(decodeStreamKeyResult.ownerId);
      }
      tmp34 = inboundStats;
    }
    inboundStats = tmp34;
    const promise = mediaContext();
    promise.then((cpu_brand) => {
      let WindowVisibilityVideoManager;
      let bitrate;
      let cpu_memory;
      let cpu_vendor;
      let currentCPUUsagePercent;
      let currentMemoryUsageKB;
      let currentSampleRate;
      let durationSeconds;
      let frameCount;
      let frameRateDecode;
      let gpu_brand;
      let gpu_count;
      let gpu_device_device_id;
      let gpu_device_revision;
      let gpu_device_vendor_id;
      let gpu_driver_version;
      let gpu_memory;
      let guild_id;
      let hardwareId;
      let hardwareId2;
      let hostname;
      let inputDeviceOSMuted;
      let inputDeviceOSVolume;
      let mediaEngine;
      let mediaEngine1;
      let num;
      let num2;
      let num3;
      let num4;
      let numViewers;
      let ownerId;
      let parentMediaSessionId;
      let parseCodecTypeResult;
      let parseDecoderResult;
      let parseEncoderResult;
      let processTimeUs;
      let region;
      let region1;
      let rtcWorkerVersion;
      let sampleRate;
      let setupCount;
      let tmp101;
      let tmp103;
      let tmp105;
      let tmp106;
      let tmp107;
      let tmp108;
      let tmp11;
      let tmp120Result5;
      let tmp120Result6;
      let tmp120Result7;
      let tmp128;
      let tmp132;
      let tmp135;
      let tmp15;
      let tmp21;
      let tmp26;
      let tmp5;
      let tmp6;
      let tmp62;
      let tmp72;
      let tmp80;
      let tmp9;
      let tmp95;
      let tmp98;
      let type;
      let voiceVersion;
      const f123827 = (type) => "video" === type.type;
      const f123828 = (type) => "video" === type.type;
      const inputDevices = MediaEngineStore.getInputDevices();
      const tmp2 = inputDevices[MediaEngineStore.getInputDeviceId(MediaEngineStore)];
      const outputDevices = MediaEngineStore.getOutputDevices();
      const tmp4 = outputDevices[MediaEngineStore.getOutputDeviceId(MediaEngineStore)];
      const obj2 = { error_name: error.valueOf(), error_code: errorInfo.errorCode, error_severity: errorInfo.severity, error_category: errorInfo.category, underlying_error: tmp5, error_message: tmp6, guild_id, channel_id: tmp9, channel_type: type, rtc_connection_id: tmp11, media_session_id: mediaSessionId, parent_media_session_id: parentMediaSessionId, context: tmp15, voice_backend_version: voiceVersion, rtc_worker_backend_version: rtcWorkerVersion, guild_region: region, hostname, duration: durationSeconds, participant_type: tmp21, num_frames: num, num_packets: num2, num_bytes: num3, num_packets_lost: num4, video_codec: parseCodecTypeResult, video_encoder: parseEncoderResult, video_decoder: parseDecoderResult, audio_capture_sample_rate_mismatch_percent: tmp62, audio_capture_processing_sample_rate: currentSampleRate, voice_processing_process_time_us: processTimeUs, voice_processing_frame_count: frameCount, voice_processing_sample_rate: sampleRate, voice_processing_setup_count: setupCount, incoming_video_stopped_for_occlusion: !WindowVisibilityVideoManager.isIncomingVideoEnabled(), bitrate, target_bitrate: tmp80, fps: frameRateDecode, target_fps: tmp95, sender_user_id: ownerId, stream_region: region1, stream_source_type: tmp98, num_stream_viewers: numViewers, video_input_resolution_height: tmp101, video_input_frame_rate: tmp103, screenshare_capture_method: getCurrentScreenshareCaptureMethod(mediaEngineConnectionId), share_application_name: tmp105, share_application_id: tmp106, share_application_executable: tmp107, share_application_distributor: tmp108, cpu_brand, cpu_vendor, cpu_memory, gpu_brand, gpu_count, gpu_memory, gpu_device_vendor_id, gpu_device_device_id, gpu_device_sub_sys_id: prop2, gpu_device_revision, gpu_driver_version, cpu_usage: currentCPUUsagePercent, memory_usage: currentMemoryUsageKB, outbound_bitrate_estimate: prop3, inbound_bitrate_estimate: prop4, hardware_enabled: MediaEngineStore.getHardwareEncoding(), audio_input_device_name: tmp128, audio_input_device_hardware_id: tmp120Result5(hardwareId), audio_output_device_name: tmp132, audio_output_device_hardware_id: tmp120Result6(hardwareId2), video_device_name: tmp135, audio_subsystem: mediaEngine.getAudioSubsystem(), automatic_audio_subsystem: MediaEngineStore.getSettings().automaticAudioSubsystem, audio_layer: mediaEngine1.getAudioLayer(), audio_input_mode: MediaEngineStore.getSettings().mode, automatic_audio_input_sensitivity_enabled: MediaEngineStore.getSettings().modeOptions.autoThreshold, audio_input_sensitivity: MediaEngineStore.getSettings().modeOptions.threshold, echo_cancellation_enabled: MediaEngineStore.getEchoCancellation(), noise_suppression_enabled: MediaEngineStore.getNoiseSuppression(), noise_cancellation_enabled: MediaEngineStore.getNoiseCancellation(), automatic_gain_control_enabled: MediaEngineStore.getAutomaticGainControl(), sidechain_compression_enabled: MediaEngineStore.getSidechainCompression(), input_volume: MediaEngineStore.getInputVolume(), output_volume: MediaEngineStore.getOutputVolume(), audio_input_device_count: Object.keys(MediaEngineStore.getInputDevices()).length, audio_output_device_count: Object.keys(MediaEngineStore.getOutputDevices()).length, app_hardware_acceleration_enabled: tmp120Result7.getAppHardwareAccelerationEnabled(), input_device_os_muted: inputDeviceOSMuted, input_device_os_volume: inputDeviceOSVolume };
      tmp5 = underlyingError;
      if (underlyingError == null) {
        tmp5 = null;
      }
      tmp6 = errorMessage;
      if (errorMessage == null) {
        tmp6 = null;
      }
      guild_id = undefined;
      if (closure_4 != null) {
        guild_id = tmp7.guild_id;
      }
      if (guild_id == null) {
        guild_id = null;
      }
      tmp9 = channelId;
      if (channelId == null) {
        tmp9 = null;
      }
      type = undefined;
      if (closure_4 != null) {
        type = tmp7.type;
      }
      if (type == null) {
        type = null;
      }
      tmp11 = rtcConnectionId;
      if (rtcConnectionId == null) {
        tmp11 = null;
      }
      if (mediaSessionId == null) {
        mediaSessionId = RTCConnectionStore.getMediaSessionId();
      }
      if (mediaSessionId == null) {
        mediaSessionId = null;
      }
      parentMediaSessionId = undefined;
      if (rTCConnection != null) {
        parentMediaSessionId = obj3.parentMediaSessionId;
      }
      if (parentMediaSessionId == null) {
        parentMediaSessionId = null;
      }
      tmp15 = mediaContext;
      if (mediaContext == null) {
        tmp15 = null;
      }
      rTCConnection = RTCConnectionStore.getRTCConnection();
      voiceVersion = undefined;
      if (rTCConnection != null) {
        voiceVersion = rTCConnection.getVoiceVersion();
      }
      if (voiceVersion == null) {
        voiceVersion = null;
      }
      rTCConnection1 = obj4.getRTCConnection();
      rtcWorkerVersion = undefined;
      if (rTCConnection1 != null) {
        rtcWorkerVersion = rTCConnection1.getRtcWorkerVersion();
      }
      if (rtcWorkerVersion == null) {
        rtcWorkerVersion = null;
      }
      region = RTCRegionStore.getRegion(obj4.getHostname());
      if (region == null) {
        region = null;
      }
      hostname = obj4.getHostname();
      if (hostname == null) {
        hostname = null;
      }
      durationSeconds = undefined;
      const obj7 = rTCConnection1;
      if (rTCConnection1 != null) {
        durationSeconds = obj7.getDurationSeconds();
      }
      if (durationSeconds == null) {
        durationSeconds = null;
      }
      tmp21 = str;
      if (str == null) {
        tmp21 = null;
      }
      num = undefined;
      if (inboundStats != null) {
        num = tmp22.num_frames;
      }
      if (num == null) {
        num = 0;
      }
      num2 = undefined;
      if (inboundStats != null) {
        num2 = tmp22.num_packets;
      }
      if (num2 == null) {
        num2 = 0;
      }
      num3 = undefined;
      if (inboundStats != null) {
        num3 = tmp22.num_bytes;
      }
      if (num3 == null) {
        num3 = 0;
      }
      if (isErrorOutbound) {
        const connectionStats = MediaEngineStatsStore.getConnectionStats(tmp24);
        let tmp33 = null;
        if (null != connectionStats) {
          const outbound = connectionStats.stats.rtp.outbound;
          let found = outbound.find(f123827);
          if (found == null) {
            found = null;
          }
          tmp33 = found;
        }
        tmp26 = tmp33;
      } else {
        tmp26 = null;
        if (null != userId) {
          const connectionStats1 = MediaEngineStatsStore.getConnectionStats(tmp24);
          tmp26 = null;
          if (null != connectionStats1) {
            let tmp29 = null;
            if (null != connectionStats1.stats.rtp.inbound[userId]) {
              let found1 = arr.find(f123828);
              if (found1 == null) {
                found1 = null;
              }
              tmp29 = found1;
            }
            tmp26 = tmp29;
          }
        }
      }
      num4 = undefined;
      if (tmp26 != null) {
        num4 = tmp26.packetsLost;
      }
      if (num4 == null) {
        num4 = 0;
      }
      parseCodecTypeResult = videoCodec;
      if (videoCodec == null) {
        let tmp36;
        const parseCodecType = VideoQualityStats.parseCodecType;
        VideoQualityStats;
        if (isErrorOutbound) {
          const connectionStats2 = MediaEngineStatsStore.getConnectionStats(tmp24);
          let tmp43 = null;
          if (null != connectionStats2) {
            const outbound1 = connectionStats2.stats.rtp.outbound;
            let found2 = outbound1.find(f123827);
            if (found2 == null) {
              found2 = null;
            }
            tmp43 = found2;
          }
          tmp36 = tmp43;
        } else {
          tmp36 = null;
          if (null != userId) {
            const connectionStats3 = MediaEngineStatsStore.getConnectionStats(tmp24);
            tmp36 = null;
            if (null != connectionStats3) {
              let tmp39 = null;
              if (null != connectionStats3.stats.rtp.inbound[userId]) {
                let found3 = arr3.find(f123828);
                if (found3 == null) {
                  found3 = null;
                }
                tmp39 = found3;
              }
              tmp36 = tmp39;
            }
          }
        }
        let name;
        if (tmp36 != null) {
          name = tmp36.codec.name;
        }
        parseCodecTypeResult = parseCodecType(name);
      }
      if (parseCodecTypeResult == null) {
        parseCodecTypeResult = null;
      }
      parseEncoderResult = videoEncoder;
      if (videoEncoder == null) {
        const parseEncoder = VideoQualityStats.parseEncoder;
        VideoQualityStats;
        const connectionStats4 = MediaEngineStatsStore.getConnectionStats(tmp24);
        let tmp52 = null;
        if (null != connectionStats4) {
          const outbound2 = connectionStats4.stats.rtp.outbound;
          let found4 = outbound2.find(f123827);
          if (found4 == null) {
            found4 = null;
          }
          tmp52 = found4;
        }
        prop = undefined;
        if (tmp52 != null) {
          prop = tmp52.encoderImplementationName;
        }
        parseEncoderResult = parseEncoder(prop);
      }
      if (parseEncoderResult == null) {
        parseEncoderResult = null;
      }
      parseDecoderResult = videoDecoder;
      if (videoDecoder == null) {
        let tmp58 = null;
        const parseDecoder = VideoQualityStats.parseDecoder;
        VideoQualityStats;
        if (null != userId) {
          const connectionStats5 = MediaEngineStatsStore.getConnectionStats(tmp24);
          tmp58 = null;
          if (null != connectionStats5) {
            let tmp59 = null;
            if (null != connectionStats5.stats.rtp.inbound[userId]) {
              let found5 = arr6.find(f123828);
              if (found5 == null) {
                found5 = null;
              }
              tmp59 = found5;
            }
            tmp58 = tmp59;
          }
        }
        prop1 = undefined;
        if (tmp58 != null) {
          prop1 = tmp58.decoderImplementationName;
        }
        parseDecoderResult = parseDecoder(prop1);
      }
      if (parseDecoderResult == null) {
        parseDecoderResult = null;
      }
      tmp62 = prop;
      if (prop == null) {
        tmp62 = null;
      }
      const connectionStats6 = MediaEngineStatsStore.getConnectionStats(tmp24);
      currentSampleRate = undefined;
      if (connectionStats6 != null) {
        const outbound3 = connectionStats6.stats.rtp.outbound;
        const found6 = outbound3.find((type) => "audio" === type.type);
        if (found6 != null) {
          currentSampleRate = found6.currentSampleRate;
        }
      }
      if (currentSampleRate == null) {
        currentSampleRate = null;
      }
      processTimeUs = undefined;
      if (prop4 != null) {
        processTimeUs = tmp66.processTimeUs;
      }
      if (processTimeUs == null) {
        processTimeUs = null;
      }
      frameCount = undefined;
      if (prop4 != null) {
        frameCount = tmp66.frameCount;
      }
      if (frameCount == null) {
        frameCount = null;
      }
      sampleRate = undefined;
      if (prop4 != null) {
        sampleRate = tmp66.sampleRate;
      }
      if (sampleRate == null) {
        sampleRate = null;
      }
      setupCount = undefined;
      if (prop4 != null) {
        setupCount = tmp66.setupCount;
      }
      if (setupCount == null) {
        setupCount = null;
      }
      WindowVisibilityVideoManager = WindowVisibilityVideoManager2.WindowVisibilityVideoManager;
      if (isErrorOutbound) {
        const connectionStats7 = obj8.getConnectionStats(tmp24);
        let tmp77 = null;
        if (null != connectionStats7) {
          const outbound4 = connectionStats7.stats.rtp.outbound;
          let found7 = outbound4.find(f123827);
          if (found7 == null) {
            found7 = null;
          }
          tmp77 = found7;
        }
        tmp72 = tmp77;
      } else {
        tmp72 = null;
        if (null != userId) {
          const connectionStats8 = obj8.getConnectionStats(tmp24);
          tmp72 = null;
          if (null != connectionStats8) {
            let tmp74 = null;
            if (null != connectionStats8.stats.rtp.inbound[userId]) {
              let found8 = arr8.find(f123828);
              if (found8 == null) {
                found8 = null;
              }
              tmp74 = found8;
            }
            tmp72 = tmp74;
          }
        }
      }
      bitrate = undefined;
      if (tmp72 != null) {
        bitrate = tmp72.bitrate;
      }
      if (bitrate == null) {
        bitrate = null;
      }
      tmp80 = null;
      if (isErrorOutbound) {
        const connectionStats9 = obj8.getConnectionStats(tmp24);
        let tmp82 = null;
        if (null != connectionStats9) {
          const outbound5 = connectionStats9.stats.rtp.outbound;
          let found9 = outbound5.find(f123827);
          if (found9 == null) {
            found9 = null;
          }
          tmp82 = found9;
        }
        let bitrateTarget;
        if (tmp82 != null) {
          bitrateTarget = tmp82.bitrateTarget;
        }
        if (bitrateTarget == null) {
          bitrateTarget = null;
        }
        tmp80 = bitrateTarget;
      }
      if (isErrorOutbound) {
        const connectionStats10 = obj8.getConnectionStats(tmp85);
        let tmp92 = null;
        if (null != connectionStats10) {
          const outbound6 = connectionStats10.stats.rtp.outbound;
          let found10 = outbound6.find(f123827);
          if (found10 == null) {
            found10 = null;
          }
          tmp92 = found10;
        }
        let frameRateEncode;
        if (tmp92 != null) {
          frameRateEncode = tmp92.frameRateEncode;
        }
        if (frameRateEncode == null) {
          frameRateEncode = null;
        }
        frameRateDecode = frameRateEncode;
      } else {
        let tmp86 = null;
        if (null != userId) {
          const connectionStats11 = obj8.getConnectionStats(tmp85);
          tmp86 = null;
          if (null != connectionStats11) {
            let tmp88 = null;
            if (null != connectionStats11.stats.rtp.inbound[userId]) {
              let found11 = arr11.find(f123828);
              if (found11 == null) {
                found11 = null;
              }
              tmp88 = found11;
            }
            tmp86 = tmp88;
          }
        }
        frameRateDecode = undefined;
        if (tmp86 != null) {
          frameRateDecode = tmp86.frameRateDecode;
        }
        if (frameRateDecode == null) {
          frameRateDecode = null;
        }
      }
      if (frameRateDecode == null) {
        frameRateDecode = null;
      }
      tmp95 = null;
      if (mediaContext === audioInputDeviceName.STREAM) {
        tmp95 = null;
        if (isErrorOutbound) {
          tmp95 = closure_24;
        }
      }
      ownerId = undefined;
      if (decodeStreamKeyResult != null) {
        ownerId = decodeStreamKeyResult.ownerId;
      }
      if (ownerId == null) {
        ownerId = null;
      }
      region1 = undefined;
      if (rTCConnection != null) {
        region1 = obj3.getRegion();
      }
      if (region1 == null) {
        region1 = null;
      }
      tmp98 = null;
      if (isErrorOutbound) {
        let streamSourceType;
        if (rTCConnection != null) {
          const analyticsContext = obj3.analyticsContext;
          if (analyticsContext != null) {
            streamSourceType = analyticsContext.streamSourceType;
          }
        }
        if (streamSourceType == null) {
          streamSourceType = null;
        }
        tmp98 = streamSourceType;
      }
      numViewers = undefined;
      if (rTCConnection != null) {
        const analyticsContext2 = obj3.analyticsContext;
        if (analyticsContext2 != null) {
          numViewers = analyticsContext2.numViewers;
        }
      }
      if (numViewers == null) {
        numViewers = null;
      }
      tmp101 = null;
      if (isErrorOutbound) {
        let tmp102 = closure_23;
        if (closure_23 == null) {
          tmp102 = null;
        }
        tmp101 = tmp102;
      }
      tmp103 = null;
      if (isErrorOutbound) {
        let tmp104 = closure_24;
        if (closure_24 == null) {
          tmp104 = null;
        }
        tmp103 = tmp104;
      }
      tmp105 = closure_25;
      if (closure_25 == null) {
        tmp105 = null;
      }
      tmp106 = closure_26;
      if (closure_26 == null) {
        tmp106 = null;
      }
      tmp107 = closure_27;
      if (closure_27 == null) {
        tmp107 = null;
      }
      tmp108 = closure_28;
      if (closure_28 == null) {
        tmp108 = null;
      }
      cpu_brand = undefined;
      if (cpu_brand != null) {
        cpu_brand = cpu_brand.cpu_brand;
      }
      if (cpu_brand == null) {
        cpu_brand = null;
      }
      cpu_vendor = undefined;
      if (cpu_brand != null) {
        cpu_vendor = cpu_brand.cpu_vendor;
      }
      if (cpu_vendor == null) {
        cpu_vendor = null;
      }
      cpu_memory = undefined;
      if (cpu_brand != null) {
        cpu_memory = cpu_brand.cpu_memory;
      }
      if (cpu_memory == null) {
        cpu_memory = null;
      }
      gpu_brand = undefined;
      if (cpu_brand != null) {
        gpu_brand = cpu_brand.gpu_brand;
      }
      if (gpu_brand == null) {
        gpu_brand = null;
      }
      gpu_count = undefined;
      if (cpu_brand != null) {
        gpu_count = cpu_brand.gpu_count;
      }
      if (gpu_count == null) {
        gpu_count = null;
      }
      gpu_memory = undefined;
      if (cpu_brand != null) {
        gpu_memory = cpu_brand.gpu_memory;
      }
      if (gpu_memory == null) {
        gpu_memory = null;
      }
      gpu_device_vendor_id = undefined;
      if (cpu_brand != null) {
        gpu_device_vendor_id = cpu_brand.gpu_device_vendor_id;
      }
      if (gpu_device_vendor_id == null) {
        gpu_device_vendor_id = null;
      }
      gpu_device_device_id = undefined;
      if (cpu_brand != null) {
        gpu_device_device_id = cpu_brand.gpu_device_device_id;
      }
      if (gpu_device_device_id == null) {
        gpu_device_device_id = null;
      }
      prop2 = undefined;
      if (cpu_brand != null) {
        prop2 = cpu_brand.gpu_device_sub_sys_id;
      }
      if (prop2 == null) {
        prop2 = null;
      }
      gpu_device_revision = undefined;
      if (cpu_brand != null) {
        gpu_device_revision = cpu_brand.gpu_device_revision;
      }
      if (gpu_device_revision == null) {
        gpu_device_revision = null;
      }
      gpu_driver_version = undefined;
      if (cpu_brand != null) {
        gpu_driver_version = cpu_brand.gpu_driver_version;
      }
      if (gpu_driver_version == null) {
        gpu_driver_version = null;
      }
      const obj9 = ProcessUtilsDefault;
      currentCPUUsagePercent = obj9.getCurrentCPUUsagePercent();
      if (currentCPUUsagePercent == null) {
        currentCPUUsagePercent = null;
      }
      const tmp120Result = ProcessUtilsDefault;
      currentMemoryUsageKB = tmp120Result.getCurrentMemoryUsageKB();
      if (currentMemoryUsageKB == null) {
        currentMemoryUsageKB = null;
      }
      const connectionStats12 = obj8.getConnectionStats(tmp24);
      prop3 = undefined;
      if (connectionStats12 != null) {
        prop3 = connectionStats12.stats.transport.outboundBitrateEstimate;
      }
      if (prop3 == null) {
        prop3 = null;
      }
      const connectionStats13 = obj8.getConnectionStats(tmp24);
      prop4 = undefined;
      if (connectionStats13 != null) {
        prop4 = connectionStats13.stats.transport.inboundBitrateEstimate;
      }
      if (prop4 == null) {
        prop4 = null;
      }
      tmp128 = audioInputDeviceName;
      const tmp127 = audioInputDeviceName;
      if (audioInputDeviceName == null) {
        let name1;
        if (tmp2 != null) {
          name1 = tmp2.name;
        }
        tmp128 = name1;
      }
      tmp120Result5 = sanitizeAudioDeviceHardwareIdDefault;
      if (null != tmp127) {
        hardwareId = prop2;
      } else if (tmp2 != null) {
        hardwareId = tmp2.hardwareId;
      }
      tmp132 = prop1;
      const tmp131 = prop1;
      if (prop1 == null) {
        let name2;
        if (tmp4 != null) {
          name2 = tmp4.name;
        }
        tmp132 = name2;
      }
      tmp120Result6 = sanitizeAudioDeviceHardwareIdDefault;
      if (null != tmp131) {
        hardwareId2 = prop3;
      } else if (tmp4 != null) {
        hardwareId2 = tmp4.hardwareId;
      }
      tmp135 = videoDeviceName;
      if (videoDeviceName == null) {
        const videoDevices = obj.getVideoDevices();
        const tmp137 = videoDevices[MediaEngineStore.getVideoDeviceId(MediaEngineStore)];
        let name3;
        if (tmp137 != null) {
          name3 = tmp137.name;
        }
        tmp135 = name3;
      }
      mediaEngine = obj.getMediaEngine();
      mediaEngine1 = obj.getMediaEngine();
      tmp120Result7 = CrossPlatformNativeUtilsDefault;
      inputDeviceOSMuted = obj.getInputDeviceOSMuted();
      if (inputDeviceOSMuted == null) {
        inputDeviceOSMuted = null;
      }
      inputDeviceOSVolume = obj.getInputDeviceOSVolume();
      if (inputDeviceOSVolume == null) {
        inputDeviceOSVolume = null;
      }
      const tmp120Result8 = AnalyticsUtilsDefault;
      tmp120Result8.track(AnalyticEvents.AV_ERROR_REPORTED, obj2);
    });
  }
  if (isErrorOutbound) {
    let tmp36 = inboundStats;
    let outboundStats1;
    const maxBy = inboundStats(tmp2[15]).maxBy;
    const tmp37 = inboundStats(tmp2[15]);
    if (rTCConnection1 != null) {
      outboundStats1 = rTCConnection1.getOutboundStats();
    }
    if (outboundStats1 == null) {
      outboundStats1 = [];
    }
    let maxByResult = maxBy(outboundStats1, (num_frames) => num_frames.num_frames);
    if (maxByResult == null) {
      maxByResult = null;
    }
    tmp34 = maxByResult;
  } else {
    tmp34 = null;
    if (null != userId) {
      let inboundStats1;
      if (rTCConnection1 != null) {
        inboundStats1 = rTCConnection1.getInboundStats(userId);
      }
      tmp34 = inboundStats1;
    }
  }
}
