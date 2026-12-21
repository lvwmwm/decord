// Module ID: 12026
// Function ID: 12027
// Name: CallTransferSession
// Dependencies: [5489, 502, 5151, 5495, 5490, 5491, 8009, 504, 12025, 2]
// Exports: useTransferableCall

// Module 12026 (CallTransferSession)
import GameConsoleConstants from "GameConsoleConstants" /* 8009 */;
import GameConsoleStore from "GameConsoleStore" /* 5489 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5495 */;
import SessionsStore from "SessionsStore" /* 5490 */;
import VoiceStateStore from "VoiceStateStore" /* 5491 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function getOtherDeviceCall(channelId) {
  if (null != RTCConnectionStore.getChannelId()) {
    return null;
  } else {
    const obj2 = GameConsoleStore;
    if (null != GameConsoleStore.getAwaitingRemoteSessionInfo()) {
      return null;
    } else {
      items = [AuthenticationStore.getSessionId(), obj2.getRemoteSessionId()];
      const voiceStatesForUserBySession = VoiceStateStore.getVoiceStatesForUserBySession(AuthenticationStore.getId());
      for (const key10005 in voiceStatesForUserBySession) {
        let tmp10 = voiceStatesForUserBySession[key10005];
        if (items.includes(key10005)) {
          continue;
        } else {
          if (null == tmp10.channelId) {
            continue;
          } else {
            let has = GAME_CONSOLE_SESSIONS.has;
            let sessionById = SessionsStore.getSessionById(key10005);
            let str;
            if (sessionById != null) {
              str = sessionById.clientInfo.os;
            }
            if (str == null) {
              str = "";
            }
            if (has(str)) {
              continue;
            } else {
              if (null == channelId) {
                let channel = ChannelStore.getChannel(tmp10.channelId);
                if (null == channel) {
                  continue;
                } else if (channel.isGuildStageVoice()) {
                  continue;
                } else {
                  return tmp10;
                }
                continue;
              }
              continue;
            }
            continue;
          }
          continue;
        }
        continue;
      }
      return null;
    }
  }
}
const GAME_CONSOLE_SESSIONS = GameConsoleConstants.GAME_CONSOLE_SESSIONS;
let items = [AuthenticationStore, ChannelStore, GameConsoleStore, RTCConnectionStore, SessionsStore, VoiceStateStore];
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferSession.tsx");

export const OTHER_DEVICE_CALL_STORES = items;
export { getOtherDeviceCall };
export function useTransferableCall(location, arg1) {
  let closure_0;
  _require = arg1;
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  items = [arg1];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => getOtherDeviceCall(closure_0), items);
  const CallTransferExperiment = require("CallTransferExperiment").CallTransferExperiment;
  let autoTrackExposure = null != stateFromStores;
  const useConfig = CallTransferExperiment.useConfig;
  const obj2 = { location };
  if (autoTrackExposure) {
    autoTrackExposure = flag;
  }
  let tmp3 = null;
  if (useConfig(obj2, { autoTrackExposure }).enabled) {
    tmp3 = stateFromStores;
  }
  return tmp3;
}
