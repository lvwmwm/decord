// Module ID: 18706
// Function ID: 18707
// Name: VoicePanelDockStatusStore
// Dependencies: [1389, 1260, 5119, 12, 2]
// Exports: initDockStatus, queueSelfJoinMoment, releaseDockStatus, setDockActiveSpeakers, setDockHasStreamers, showSelfJoinMoment, showVoiceMoment, useDockHasStreamers, useDockSubject, useDockUserPlayingSoundboardId

// Module 18706 (VoicePanelDockStatusStore)
import _slicedToArray from "_slicedToArray" /* 5119 */;
import UserStore from "UserStore" /* 1389 */;
import module_1260 from "module_1260" /* 1260 */;
import module_12_mod from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

let map;

function endMoment() {
  let moment;
  let speakerUserId;
  c5 = null;
  const state = closure_8.getState();
  ({ moment, speakerUserId } = state);
  closure_9.cancel();
  const obj = closure_8;
  if (null != moment) {
    if (closure_6.includes(moment.userId)) {
      closure_9(moment.userId);
    }
    if (null != c7) {
      closure_9(c7);
    }
    obj.setState({ moment: null });
  }
  if (null != speakerUserId) {
    if (closure_6.includes(speakerUserId)) {
      closure_9(speakerUserId);
    }
  }
  closure_9(c7);
}
const selfjoined = { joined: 3000, "self-joined": 3000, left: 1500, streaming: 3000 };
let c4 = null;
let c5 = null;
let closure_6 = [];
let c7 = null;
let closure_8 = module_1260.createWithEqualityFn(() => {
  const obj = { channelId: null, moment: null, speakerUserId: null, hasStreamers: false, playingSoundboardSounds: new Map() };
  new Map();
  return obj;
});
let module_12 = module_12_mod;
let closure_9 = module_12.throttle((speakerUserId) => {
  const hasItem = null == speakerUserId || closure_6.includes(speakerUserId);
  if (hasItem) {
    const obj = { speakerUserId };
    closure_8.setState(obj);
  }
}, 1500);
module_12 = module_12_mod;
let closure_10 = module_12.debounce(() => {
  closure_9.cancel();
  closure_8.setState({ speakerUserId: null });
}, 1500);
const result = size.fileFinishedImporting("modules/voice_panel/native/dock/VoicePanelDockStatusStore.tsx");

export function queueSelfJoinMoment(arg0) {
  c4 = arg0;
}
export function showSelfJoinMoment(arg0, userId) {
  let obj2;
  let timeout;
  if (c4 === arg0) {
    c4 = null;
    if (closure_8.getState().channelId === arg0) {
      if (null != UserStore.getUser(userId)) {
        const moment = obj3.getState().moment;
        let kind;
        if (moment != null) {
          kind = moment.kind;
        }
        const tmp2 = kind === "self-joined" && moment.userId === userId;
        if (!tmp2) {
          const obj = { moment: obj2 };
          obj2 = { userId, kind: "self-joined" };
          closure_8.setState(obj);
          if (null != timeout) {
            const _clearTimeout = clearTimeout;
            clearTimeout(timeout);
            timeout = null;
          }
          const _setTimeout = setTimeout;
          timeout = setTimeout(endMoment, selfjoined["self-joined"]);
        }
      }
    }
  }
}
export function useDockSubject(arg0) {
  let closure_0 = arg0;
  return closure_8((channelId) => {
    let tmp = null;
    if (channelId.channelId === closure_0) {
      let moment;
      if (null != channelId.moment) {
        moment = channelId.moment;
      } else {
        moment = null;
        if (null != channelId.speakerUserId) {
          moment = { kind: "speaker", userId: channelId.speakerUserId };
          const obj = { kind: "speaker", userId: channelId.speakerUserId };
        }
      }
      tmp = moment;
    }
    return tmp;
  }, _slicedToArray.shallow);
}
export function useDockHasStreamers(arg0) {
  let closure_0 = arg0;
  return closure_8((channelId) => channelId.channelId === closure_0 && channelId.hasStreamers);
}
export function useDockUserPlayingSoundboardId(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  return closure_8((channelId) => {
    let tmp = null;
    if (channelId.channelId === closure_0) {
      const playingSoundboardSounds = channelId.playingSoundboardSounds;
      let value = playingSoundboardSounds.get(closure_1);
      if (value == null) {
        value = null;
      }
      tmp = value;
    }
    return tmp;
  });
}
export function setDockHasStreamers(arg0, hasStreamers) {
  const obj = closure_8;
  if (closure_8.getState().channelId === arg0) {
    const obj2 = { hasStreamers };
    obj.setState(obj2);
  }
}
export function setDockActiveSpeakers(arg0, arr, playingSoundboardSounds) {
  const obj = closure_8;
  if (closure_8.getState().channelId === arg0) {
    closure_6 = arr;
    const obj2 = { playingSoundboardSounds };
    obj.setState(obj2);
    let atResult = arr.at(-1);
    if (atResult == null) {
      atResult = null;
    }
    if (atResult !== c7) {
      c7 = atResult;
      if (null == atResult) {
        closure_9.cancel();
        closure_10();
      } else {
        closure_10.cancel();
        closure_9(atResult);
      }
    }
  }
}
export function showVoiceMoment(arg0, userId, kind) {
  let obj3;
  let timeout;
  if (closure_8.getState().channelId === arg0) {
    if (null != UserStore.getUser(userId)) {
      const moment = obj.getState().moment;
      kind = undefined;
      if (moment != null) {
        kind = moment.kind;
      }
      const tmp3 = kind === kind && moment.userId === userId;
      if (!tmp3) {
        const obj2 = { moment: obj3 };
        obj3 = { userId, kind };
        closure_8.setState(obj2);
        if (null != timeout) {
          const _clearTimeout = clearTimeout;
          clearTimeout(timeout);
          timeout = null;
        }
        const _setTimeout = setTimeout;
        timeout = setTimeout(endMoment, selfjoined[kind]);
      }
    }
  }
}
export function initDockStatus(channelId) {
  if (null != c5) {
    const _clearTimeout = clearTimeout;
    clearTimeout(c5);
    c5 = null;
  }
  closure_9.cancel();
  closure_10.cancel();
  closure_6 = [];
  c7 = null;
  const setState = closure_8.setState;
  const obj = { channelId, moment: null, speakerUserId: null, hasStreamers: false, playingSoundboardSounds: new Map() };
  new Map();
  setState(obj);
}
export function releaseDockStatus(arg0) {
  const tmp = closure_8;
  if (closure_8.getState().channelId === arg0) {
    if (null != c5) {
      const _clearTimeout = clearTimeout;
      clearTimeout(c5);
      c5 = null;
    }
    closure_9.cancel();
    closure_10.cancel();
    closure_6 = [];
    c7 = null;
    const _Map = Map;
    const self = this;
    const self2 = this;
    const setState = tmp.setState;
    const obj = { channelId: null, moment: null, speakerUserId: null, hasStreamers: false, playingSoundboardSounds: map };
    map = new Map();
    setState(obj);
  }
}
