// Module ID: 20494
// Function ID: 20495
// Name: useStableParticipant
// Dependencies: [5578, 502, 2140, 1392, 5592, 558, 504, 6021, 10135, 12122, 2]
// Exports: default, isStableActivityParticipant, isStableParticipantWithUser, isStableStreamParticipant, isStableUserParticipant, stableParticipantHasVideo

// Module 20494 (useStableParticipant)
import shallowEqualDefault from "shallowEqual" /* 558 */;
import CallConstants from "CallConstants" /* 5592 */;
import NicknameUtils from "NicknameUtils" /* 6021 */;
import useAvatarDecoration from "useAvatarDecoration" /* 10135 */;
import participantHasVideoDefault from "participantHasVideo" /* 12122 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

function areStableParticipantsEqual(arg0, arg1) {
  let tmp = arg0 === arg1;
  if (!tmp) {
    tmp = null != arg0 && null != arg1 && shallowEqualDefault(arg0, arg1);
    const tmp3 = null != arg0 && null != arg1 && shallowEqualDefault(arg0, arg1);
  }
  return tmp;
}
const ParticipantTypes = CallConstants.ParticipantTypes;
const result = size.fileFinishedImporting("modules/voice_panel/native/utils/useStableParticipant.tsx");

export default function useStableParticipant(id, arg1, arg2) {
  let closure_2;
  _require = id;
  let closure_1 = arg1;
  dependencyMap = arg2;
  let obj = require("get initialized");
  const items = [ChannelRTCStore, UserStore, AuthenticationStore, MediaEngineStore];
  const items1 = [id, arg1, arg2];
  return obj.useStateFromStores(items, () => {
    let flag;
    let guildId;
    let id1;
    let id4;
    let id5;
    let obj5;
    let obj6;
    let streamId;
    let streamId2;
    let tmp7;
    let voiceState;
    if (null != id) {
      const participant = ChannelRTCStore.getParticipant(closure_1, tmp);
      const tmp3 = closure_1;
      if (null == participant) {
        const user = UserStore.getUser(tmp);
        if (null != user) {
          const id3 = user.id;
          const obj3 = { type: ParticipantTypes.USER, id, user, selfVideo: false, canRenderVideo: false, userNick: obj5.getName(closure_2, tmp3, user), userAvatarDecoration: obj6.getAvatarDecoration(user, closure_2), streamId: "String", ringing: null, hasVideo: "(function DoubleTapToReactActionSheetTsx1(){let[sizeValue,left,rotationValue,top,positionValue,opacityValue]=this.__closure;return{position:'absolute',transform:[{scale:sizeValue.get()},{rotate:(left===true?-1:1)*rotationValue.get()+\"deg\"}],top:top===true?-positionValue.get():positionValue.get(),left:left===true?-positionValue.get()*1.5:positionValue.get()*1.5,opacity:opacityValue.get()};})", isSelf: id3 === id1 };
          id1 = AuthenticationStore.getId();
          obj5 = NicknameUtils;
          obj6 = useAvatarDecoration;
          return obj3;
        }
      } else {
        const tmp15 = participantHasVideoDefault(participant);
        const type = participant.type;
        if (ParticipantTypes.ACTIVITY === type) {
          return { type: participant.type, id, applicationId: participant.applicationId };
        } else {
          if (ParticipantTypes.STREAM !== type) {
            if (ParticipantTypes.HIDDEN_STREAM !== type) {
              if (ParticipantTypes.USER === type) {
                id = participant.user.id;
                const obj = { type: participant.type, id, user: null, selfVideo: flag, userNick: null, userAvatarDecoration: null, streamId, ringing: participant.ringing, hasVideo: tmp15, canRenderVideo: tmp7, isSelf: id === id4 };
                ({ user: obj.user, voiceState } = participant);
                flag = undefined;
                id4 = AuthenticationStore.getId();
                if (voiceState != null) {
                  flag = voiceState.selfVideo;
                }
                if (flag == null) {
                  flag = false;
                }
                ({ userNick: obj.userNick, userAvatarDecoration: obj.userAvatarDecoration, streamId } = participant);
                tmp7 = tmp15 && !MediaEngineStore.isLocalVideoDisabled(participant.user.id);
                return obj;
              }
            }
          }
          const id2 = participant.user.id;
          const obj9 = { type: participant.type, id, user: null, userNick: null, streamId: streamId2, streamGuildId: guildId, hasVideo: tmp15, isSelf: id2 === id5 };
          ({ user: obj2.user, userNick: obj2.userNick, streamId: streamId2 } = participant);
          id5 = AuthenticationStore.getId();
          guildId = participant.stream.guildId;
          return obj9;
        }
      }
    }
  }, items1, areStableParticipantsEqual);
};
export function isStableStreamParticipant(participant) {
  let type;
  const _Boolean = Boolean;
  if (participant != null) {
    type = participant.type;
  }
  let tmp3 = type === ParticipantTypes.STREAM;
  if (!tmp3) {
    let type1;
    if (participant != null) {
      type1 = participant.type;
    }
    tmp3 = type1 === tmp2.HIDDEN_STREAM;
  }
  return _Boolean(tmp3);
}
export function isStableUserParticipant(type) {
  type = undefined;
  const _Boolean = Boolean;
  if (type != null) {
    type = type.type;
  }
  return _Boolean(type === ParticipantTypes.USER);
}
export function isStableActivityParticipant(participant) {
  let type;
  const _Boolean = Boolean;
  if (participant != null) {
    type = participant.type;
  }
  return _Boolean(type === ParticipantTypes.ACTIVITY);
}
export function isStableParticipantWithUser(participant) {
  let type;
  const _Boolean = Boolean;
  if (participant != null) {
    type = participant.type;
  }
  let tmp3 = type === ParticipantTypes.STREAM;
  if (!tmp3) {
    let type1;
    if (participant != null) {
      type1 = participant.type;
    }
    tmp3 = type1 === tmp2.HIDDEN_STREAM;
  }
  let _BooleanResult = _Boolean(tmp3);
  if (!_BooleanResult) {
    let type2;
    const _Boolean2 = Boolean;
    if (participant != null) {
      type2 = participant.type;
    }
    _BooleanResult = _Boolean2(type2 === tmp2.USER);
  }
  return _BooleanResult;
}
export function stableParticipantHasVideo(type) {
  type = undefined;
  const _Boolean = Boolean;
  if (type != null) {
    type = type.type;
  }
  let tmp4 = !_Boolean(type === ParticipantTypes.ACTIVITY);
  _Boolean(type === ParticipantTypes.ACTIVITY);
  if (tmp4) {
    let selfVideo;
    let type1;
    const _Boolean2 = Boolean;
    if (type != null) {
      type1 = type.type;
    }
    let tmp6 = type1 === tmp2.STREAM;
    if (!tmp6) {
      let type2;
      if (type != null) {
        type2 = type.type;
      }
      tmp6 = type2 === tmp2.HIDDEN_STREAM;
    }
    if (_Boolean2(tmp6)) {
      selfVideo = null != type.streamId;
    } else {
      selfVideo = type.selfVideo;
    }
    tmp4 = selfVideo;
  }
  return tmp4;
}
