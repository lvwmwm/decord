// Module ID: 12833
// Function ID: 12834
// Name: useConjureRecipientFrame
// Dependencies: [5, 32, 19, 5577, 5578, 12821, 5579, 504, 10106, 1289, 8021, 2]
// Exports: default

// Module 12833 (useConjureRecipientFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import leaveFrame from "leaveFrame" /* 8021 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import FramesStore from "FramesStore" /* 5577 */;
import FramesConstants from "FramesConstants" /* 5578 */;
import size from "module_2" /* 2 */;

let applicationId, c5;

let metroImportDefault;
let metroRequire;
let _slicedToArray = _slicedToArray_mod;
({ asLaunched: metroRequire, makeFrameId: metroImportDefault } = FramesConstants);
const result = size.fileFinishedImporting("modules/conjure/share/useConjureRecipientFrame.tsx");

export default function useConjureRecipientFrame(channelId) {
  let application;
  let c11;
  let closure_3;
  let guildId;
  let project;
  let shared;
  let state;
  let str2;
  let tmp14;
  ({ shared, guildId } = channelId);
  channelId = channelId.channelId;
  const ticket = channelId.ticket;
  _slicedToArray = undefined;
  let guildId1;
  let channelId1;
  let id;
  let id1;
  let attempt;
  let startAt;
  let closure_10;
  c11 = undefined;
  let memo;
  let closure_13;
  let closure_14;
  let stateFromStores;
  let closure_16;
  let closure_17;
  ({ project, application } = shared);
  let tmp = guildId;
  const tmp2 = channelId;
  let obj = guildId(channelId[5]);
  const sharedFrameDestination = obj.useSharedFrameDestination(project, application, { guildId, channelId });
  let obj2 = guildId1;
  const tmp4 = _slicedToArray;
  const tmp5 = _slicedToArray(guildId1.useState(false), 2);
  _slicedToArray = tmp5[1];
  let tmp6;
  if (!tmp5[0]) {
    guildId1 = undefined;
    if (sharedFrameDestination != null) {
      guildId1 = sharedFrameDestination.guildId;
    }
    tmp6 = guildId1;
  }
  guildId1 = tmp6;
  channelId1 = undefined;
  if (sharedFrameDestination != null) {
    channelId1 = sharedFrameDestination.channelId;
  }
  id = application.id;
  id1 = obj2.useId();
  const tmp4Result = tmp4(obj2.useState({ attempt: 0, startAt: 0 }), 2);
  const first = tmp4Result[0];
  attempt = first.attempt;
  startAt = first.startAt;
  closure_10 = tmp4Result[1];
  [tmp14, c11] = tmp4(obj2.useState(), 2);
  const items = [tmp6, channelId1, id1, attempt];
  tmp4(obj2.useState(), 2);
  memo = obj2.useMemo(() => {
    let obj;
    const combined = "share-" + id1 + "-" + attempt;
    if (null == guildId1) {
      obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO, instanceKey: combined };
      const obj2 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO, instanceKey: combined };
    } else if (null == channelId1) {
      obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN, shareModalId: combined };
      const obj3 = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN, shareModalId: combined };
    } else {
      obj = { type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: tmp9, guildId: tmp2, shareModalId: combined };
    }
    return obj;
  }, items);
  const tmp16 = id1(id, memo);
  closure_13 = tmp16;
  const tmp17 = memo.type === tmp(tmp2[6]).EmbeddedSurfaceType.DEMO;
  closure_14 = tmp17;
  const items1 = [channelId1];
  const items2 = [tmp16];
  const tmpResult = tmp(tmp2[7]);
  stateFromStores = tmpResult.useStateFromStores(items1, () => {
    const tmp = metroRequire(FramesStore.getFrame(closure_13));
    let demoStatus;
    if (tmp != null) {
      demoStatus = tmp.data.demoStatus;
    }
    return demoStatus;
  }, items2);
  closure_16 = tmp19;
  const items3 = [id, channelId, tmp17, tmp16, guildId, tmp19, startAt, memo, ticket];
  const effect = obj2.useEffect(() => {
    let _true;
    let obj = function _open() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj7;
        if (applicationId === 2) {
          applicationId = 3;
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
          let c4;
          try {
            let _undefined;
            applicationId = 2;
            if (0 === c5) {
              if (arg0 === 1) {
                applicationId = 3;
                throw value;
              } else if (arg0 === 2) {
                applicationId = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let obj6;
                const shareTicket = tmp;
                let closure_1 = tmp4;
                c4 = 1;
                const obj4 = { applicationId, surface, showErrorModal: false };
                const launchFrame = _true(timerId[8]).launchFrame;
                const tmp46 = _true(timerId[8]);
                if (closure_1_14) {
                  const obj5 = { shareTicket };
                  obj6 = obj5;
                } else {
                  _undefined = closure_1;
                  if (closure_1 == null) {
                    _undefined = undefined;
                  }
                  obj6 = { launch: obj7 };
                  obj7 = { entry: "share", sourceChannelId: _undefined, sourceGuildId: _undefined };
                }
                const merged = Object.assign(obj6);
                c5 = 2;
                applicationId = 1;
                const obj8 = { value: launchFrame(obj4), done: false };
                return obj8;
              }
            } else {
              if (1 === c5) {
                c4 = 0;
                _undefined = tmp37;
                const tmp14 = closure_130_0;
                if (tmp14) {
                  applicationId = 3;
                  return { value: "JSON", done: null };
                } else {
                  const tmp15 = closure_1_14;
                  if (!tmp15) {
                    if (_undefined instanceof _true(timerId[9]).HTTPResponseError) {
                      tmp37(true);
                      applicationId = 3;
                      const obj9 = { value: undefined, done: true };
                      return obj9;
                    }
                  }
                  const obj10 = { id, state: "failed" };
                  closure_1_11(obj10);
                }
              } else if (arg0 === 1) {
                applicationId = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                applicationId = 3;
                const obj11 = { value, done: true };
                return obj11;
              } else {
                const tmp6 = closure_130_0;
                if (!tmp6) {
                  obj = { id, state: "ready" };
                  closure_1_11(obj);
                }
                c4 = 0;
              }
              applicationId = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp37) {
            if (0 === c4) {
              applicationId = 3;
              throw tmp37;
            } else {
              c5 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_16;
    if (tmp) {
      function open() {
        return obj(...arguments);
      }
      let c0 = false;
      const tmp3 = globalThis;
      const _Date = Date;
      const diff = startAt - Date.now();
      let timerId = null;
      if (diff > 0) {
        const _setTimeout = setTimeout;
        timerId = setTimeout(open, diff);
      }
      if (null == timerId) {
        open();
      }
      return () => {
        if (null != timerId) {
          const _clearTimeout = clearTimeout;
          clearTimeout(tmp);
        }
        let c0 = true;
        obj = leaveFrame;
        obj.leaveFrame(closure_13);
      };
    }
  }, items3);
  let id2;
  if (tmp14 != null) {
    id2 = tmp14.id;
  }
  if (id2 === tmp16) {
    state = tmp14.state;
  }
  let tmp22 = tmp17;
  if (tmp22) {
    tmp22 = "ready" === state;
  }
  if (tmp22) {
    tmp22 = null == stateFromStores;
  }
  closure_17 = tmp22;
  const items4 = [tmp16, tmp22];
  const effect1 = obj2.useEffect(() => {
    let closure_0;
    if (closure_17) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => {
        const obj = { id, state: "failed" };
        return closure_1_11(obj);
      }, 120000);
      return () => clearTimeout(closure_0);
    }
  }, items4);
  let obj3 = {
    frameId: tmp16,
    demo: tmp17,
    attempt,
    retry() {
      let num = 0;
      if (null != stateFromStores) {
        num = 0;
        if ("ready" !== stateFromStores) {
          num = tmp.retryAt;
        }
      }
      const obj = { attempt: attempt + 1, startAt: num };
      closure_10(obj);
    },
    reset() {
      const obj = { attempt: attempt + 1, startAt: 0 };
      closure_10(obj);
    },
    state: str2
  };
  str2 = "failed";
  if (project.application_id === id) {
    str2 = "failed";
    if ("failed" !== state) {
      if (null == stateFromStores) {
        let str4;
        if (null == state) {
          let str5 = "loading";
          if (tmp17) {
            str5 = "pending";
          }
          str4 = str5;
        } else {
          str4 = "ready";
        }
        str2 = str4;
      } else {
        str2 = "failed";
      }
    }
  }
  return obj3;
};
