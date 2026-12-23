// Module ID: 5579
// Function ID: 5580
// Name: FramesStore
// Dependencies: [5580, 5582, 1082, 5583, 1384, 504, 5586, 5587, 572, 2]

// Module 5579 (FramesStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1082 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import getURLForApplicationDefault from "getURLForApplication" /* 5583 */;
import EmbeddedAppTypes from "EmbeddedAppTypes" /* 5586 */;
import getChannelIdForEmbeddedSurfaceDefault from "getChannelIdForEmbeddedSurface" /* 5587 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import size from "module_2" /* 2 */;

let set;

let c3;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function computeMuted(poolVisibility, userMuted) {
  return "hidden" === poolVisibility || userMuted || muted;
}
function findFrameByIframeId(iframeId) {
  const values = map.values();
  for (const item10009 of values) {
    let tmp2 = item10009;
    if (metroImportAll(item10009)) {
      if (tmp2.data.iframeId === iframeId) {
        obj.return();
        return item10009;
      }
    }
    continue;
  }
}
({ asLaunched: c3, FRAME_HOST_STATE_MAX_AGE_MS: closure_4, FrameIntent: hasOwnProperty, FrameLayoutModes: metroRequire, getFrameIntentForSurface: metroImportDefault, isLaunched: metroImportAll, makeFrameId: c9 } = FramesConstants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const NOOP_TRUE = Constants.NOOP_TRUE;
const map = new Map();
let closure_13 = { audible: false };
let frameId = null;
const map1 = new Map();
let muted = false;
const Store = get_initializedDefault.Store;
class FramesStoreClass extends Store {
  isPageLoaded(frameId, iframeId) {
    const value = map.get(frameId);
    const pageLoaded = metroImportAll(value) && value.data.iframeId === iframeId && value.data.pageLoaded;
    return pageLoaded;
  }
  getFrame(arg0) {
    if (null != arg0) {
      return map.get(arg0);
    }
  }
  isFramePooled(frameId) {
    const value = map.get(frameId);
    const tmp2 = metroImportAll(value) && "unpooled" !== value.data.poolVisibility;
    return tmp2;
  }
  isFrameVisible(id) {
    const value = map.get(id);
    const tmp2 = metroImportAll(value);
    let tmp3 = !tmp2;
    if (tmp2) {
      tmp3 = "hidden" !== value.data.poolVisibility;
    }
    return tmp3;
  }
  getFrameByIframeId(iframeId) {
    return findFrameByIframeId(iframeId);
  }
  isDeviceMuted() {
    return muted;
  }
  getMainFrame() {
    let tmp = null;
    if (null != frameId) {
      let value = map.get(frameId);
      if (value == null) {
        value = null;
      }
      tmp = value;
    }
    return tmp;
  }
  getAllFrames() {
    return Array.from(map.values());
  }
  getFrameByEmbeddedContext(context, iframeId) {
    if (context.source.type === EmbeddedAppTypes.EmbeddedContextSourceType.FRAME) {
      const tmp3 = _false(map.get(context.source.frameId));
      if (null != tmp3) {
        if (tmp3.data.iframeId === iframeId) {
          return tmp3;
        }
      }
    }
  }
  getFrameBySurface(arg0, arg1) {
    return map.get(React4(arg0, arg1));
  }
  getFramesForSurface(arg0) {
    let closure_0 = arg0;
    const arr = Array.from(map.values());
    return arr.filter((applicationId) => React4(applicationId.applicationId, closure_0) === applicationId.id);
  }
  getFramesForChannel(id) {
    let closure_0 = id;
    const arr = Array.from(map.values());
    return arr.filter((surface) => getChannelIdForEmbeddedSurfaceDefault(surface.surface) === id);
  }
}
const prototype = FramesStoreClass.prototype;
FramesStoreClass.displayName = "FramesStore";
let obj = {
  FRAME_LAUNCH_START: function handleFrameLaunchStart(arg0) {
    let applicationId;
    let hostWindowKey;
    let invite;
    let launch;
    let launchRequestId;
    let surface;
    ({ frameId, surface, hostWindowKey } = arg0);
    ({ applicationId, launch, invite, launchRequestId } = arg0);
    const obj = { id: frameId, applicationId, intent: metroImportDefault(surface), surface, state: "loading", data: null, hostWindowKey, launch, invite, launchRequestId };
    set = map.set;
    if (hostWindowKey == null) {
      hostWindowKey = null;
    }
    const result = set(frameId, obj);
  },
  FRAME_LAUNCH: function handleFrameLaunch(arg0) {
    let hostWindowKey;
    let invite;
    let launch;
    let launchRequestId;
    let obj4;
    let proxyTicket;
    let tmp9;
    ({ frameId, launch, hostWindowKey, launchRequestId } = arg0);
    ({ proxyTicket, invite } = arg0);
    const value = map.get(frameId);
    if (null != value) {
      const tmp2 = null != launchRequestId && value.launchRequestId !== launchRequestId;
      if (!tmp2) {
        const tmp5 = getURLForApplicationDefault(value.applicationId);
        let tmp6 = tmp5;
        const tmp3 = importDefault;
        if (null != tmp5) {
          tmp6 = tmp5;
          if (null != launch.path) {
            const tmp3Result = tmp3(1384);
            const str = tmp3Result.toURLSafe(launch.path, tmp5);
            let str1;
            if (str != null) {
              str1 = str.toString();
            }
            tmp6 = str1;
          }
        }
        if (null == tmp6) {
          map.delete(frameId);
          if (frameId === frameId) {
            frameId = null;
          }
        } else {
          const applicationId = value.applicationId;
          const obj2 = { id: value.id, applicationId, intent: null, surface: null, launchRequestId: null, state: "launched", data: obj4 };
          ({ intent: obj3.intent, surface: obj3.surface, launchRequestId: obj3.launchRequestId } = value);
          const _Date2 = Date;
          obj4 = { url: tmp6, connectedSince: Date.now(), layoutMode: metroRequire.FOCUSED, activityPanelMode: ActivityPanelModes.PANEL, proxyTicket, proxyTicketRefreshing: false, proxyTicketRequestId: null, proxyTicketForRefresh: tmp9, orientationLock: null, pipOrientationLock: null, runsInBackground: false, pictureInPictureInteractive: false, poolVisibility: "unpooled", muted, userMuted: false, iframeId: null, pageLoaded: false, hostWindowKey, launch, invite };
          set = map.set;
          const value2 = map1.get(applicationId);
          tmp9 = null != value2;
          if (tmp9) {
            const _Date = Date;
            tmp9 = Date.now() - value2 < React3;
          }
          const merged = Object.assign(closure_13);
          if (hostWindowKey == null) {
            hostWindowKey = null;
          }
          const result = set(frameId, obj2);
        }
      }
    }
    return false;
  },
  FRAME_LAUNCH_FAIL: function handleFrameLaunchFail(arg0) {
    let launchRequestId;
    ({ frameId, launchRequestId } = arg0);
    const value = map.get(frameId);
    const obj = map;
    if (null != value) {
      const tmp2 = null != launchRequestId && value.launchRequestId !== launchRequestId;
      if (tmp2) {
        return false;
      }
    }
    obj.delete(frameId);
    if (frameId === frameId) {
      frameId = null;
    }
  },
  FRAME_STOP: function handleFrameStop(frameId) {
    frameId = frameId.frameId;
    map.delete(frameId);
    const obj = map;
    if (frameId === frameId) {
      frameId = null;
    }
    const arr = Array.from(obj.values());
    if (!arr.some(metroImportAll)) {
      muted = false;
    }
  },
  FRAME_CLEAR_MAIN_SLOT: function handleFrameClearMainSlot(frameId) {
    if (frameId !== frameId.frameId) {
      return false;
    } else {
      frameId = null;
    }
  },
  FRAME_PROMOTE: function handleFramePromote(frameId) {
    frameId = frameId.frameId;
    if (null == map.get(frameId)) {
      return false;
    }
  },
  FRAME_UPDATE_LAYOUT_MODE: function handleFrameUpdateLayoutMode(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { layoutMode: tmp };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_SET_PANEL_MODE: function handleSetPanelMode(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { activityPanelMode: tmp };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_SET_ORIENTATION_LOCK_STATE: function handleOrientationLockState(arg0) {
    let lockState;
    let obj2;
    let pictureInPictureLockState;
    ({ frameId, lockState, pictureInPictureLockState } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp5 = metroImportAll(value);
      const tmp2 = map;
      if (tmp5) {
        let flag2 = tmp(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp2.set;
          const merged = Object.assign(value);
          const data = value.data;
          obj2 = { orientationLock: lockState, pipOrientationLock: pictureInPictureLockState };
          const merged1 = Object.assign(data);
          if (lockState == null) {
            lockState = null;
          }
          if (undefined === pictureInPictureLockState) {
            pictureInPictureLockState = data.pipOrientationLock;
          }
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_RUNS_IN_BACKGROUND: function handleSetRunsInBackground(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { runsInBackground: tmp };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_SET_PICTURE_IN_PICTURE_INTERACTIVE: function handleSetPictureInPictureInteractive(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { pictureInPictureInteractive: tmp };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_SET_PROXY_TICKET_REFRESHING: function handleSetProxyTicketRefreshing(frameId) {
    let tmp13;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp7 = metroImportAll(value);
      const tmp4 = map;
      if (tmp7) {
        let flag2 = tmp3(value.data);
        if (flag2) {
          const obj = { data: tmp13 };
          set = tmp4.set;
          const merged = Object.assign(value);
          const obj2 = {};
          const merged1 = Object.assign(value.data);
          if (tmp) {
            obj2.proxyTicketRefreshing = true;
            obj2.proxyTicketRequestId = tmp2;
            tmp13 = obj2;
          } else {
            obj2.proxyTicketRefreshing = false;
            tmp13 = obj2;
          }
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp7 = flag2;
      }
      flag = tmp7;
    }
    return flag;
  },
  FRAME_UPDATE_PROXY_TICKET: function handleUpdateProxyTicket(arg0) {
    let obj2;
    let refresh;
    ({ frameId, refresh } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp7 = metroImportAll(value);
      const tmp4 = map;
      if (tmp7) {
        let flag2 = tmp3(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp4.set;
          const merged = Object.assign(value);
          obj2 = { proxyTicket: tmp2, proxyTicketForRefresh: refresh };
          const merged1 = Object.assign(value.data);
          if (!refresh) {
            const value2 = map1.get(tmp);
            let tmp15 = null != value2;
            if (tmp15) {
              const _Date = Date;
              tmp15 = Date.now() - value2 < React3;
            }
            refresh = tmp15;
          }
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp7 = flag2;
      }
      flag = tmp7;
    }
    return flag;
  },
  FRAME_POOL_VISIBILITY_UPDATE: function handleFramePoolVisibilityUpdate(arg0) {
    let obj2;
    let poolVisibility;
    ({ frameId, poolVisibility } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp5 = metroImportAll(value);
      const tmp2 = map;
      if (tmp5) {
        let flag2 = tmp(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp2.set;
          const merged = Object.assign(value);
          const data = value.data;
          obj2 = { poolVisibility, muted: "hidden" === poolVisibility || data.userMuted || muted };
          const merged1 = Object.assign(data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_SET_USER_MUTED: function handleSetUserMuted(arg0) {
    let obj2;
    ({ frameId, muted } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp4 = metroImportAll(value);
      const tmp = map;
      if (tmp4) {
        let flag2 = value.data.userMuted !== muted;
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp.set;
          const merged = Object.assign(value);
          const data = value.data;
          obj2 = { userMuted: muted, muted: "hidden" === data.poolVisibility || muted || muted };
          const merged1 = Object.assign(data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_SET_DEVICE_MUTED: function handleSetDeviceMuted(muted) {
    let obj2;
    muted = muted.muted;
    if (muted === muted) {
      return false;
    } else {
      const values = map.values();
      const iter = values[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp4 = nextResult;
        if (metroImportAll(nextResult)) {
          let obj = { data: obj2 };
          set = map.set;
          let id = tmp4.id;
          let merged = Object.assign(nextResult);
          obj2 = { muted: computeMuted(tmp4.data.poolVisibility, tmp4.data.userMuted) };
          let merged1 = Object.assign(tmp4.data);
          let result = set(id, obj);
        }
        continue;
      }
    }
  },
  EMBEDDED_APP_SHIM_STATE_UPDATE: function handleEmbeddedAppShimStateUpdate(state) {
    let obj2;
    state = state.state;
    const tmp = findFrameByIframeId(state.iframeId);
    let tmp2 = null != tmp;
    if (tmp2) {
      const id = tmp.id;
      let flag = false;
      if (null != id) {
        const value = map.get(id);
        let tmp7 = metroImportAll(value);
        const tmp4 = map;
        if (tmp7) {
          let flag2 = tmp3(value.data);
          if (flag2) {
            const obj = { data: obj2 };
            set = tmp4.set;
            const merged = Object.assign(value);
            obj2 = { audible: state.audible };
            const merged1 = Object.assign(value.data);
            const result = set(id, obj);
            flag2 = true;
          }
          tmp7 = flag2;
        }
        flag = tmp7;
      }
      tmp2 = flag;
    }
    return tmp2;
  },
  EMBEDDED_APP_SHIM_DISCONNECT: function handleEmbeddedAppShimDisconnect(iframeId) {
    let obj2;
    const tmp = findFrameByIframeId(iframeId.iframeId);
    let tmp2 = null != tmp;
    if (tmp2) {
      const id = tmp.id;
      let flag = false;
      if (null != id) {
        const value = map.get(id);
        let tmp7 = metroImportAll(value);
        const tmp4 = map;
        if (tmp7) {
          let flag2 = tmp3(value.data);
          if (flag2) {
            const obj = { data: obj2 };
            set = tmp4.set;
            const merged = Object.assign(value);
            obj2 = {};
            const merged1 = Object.assign(value.data);
            const merged2 = Object.assign(closure_13);
            const result = set(id, obj);
            flag2 = true;
          }
          tmp7 = flag2;
        }
        flag = tmp7;
      }
      tmp2 = flag;
    }
    return tmp2;
  },
  FRAME_PAGE_LOADED: function handleFramePageLoaded(arg0) {
    let demoStatus;
    let obj2;
    let tmp15;
    ({ frameId, demoStatus } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp5 = metroImportAll(value);
      const tmp2 = map;
      if (tmp5) {
        const data = value.data;
        let tmp6 = data.iframeId === tmp;
        if (tmp6) {
          const pageLoaded = data.pageLoaded;
          let tmp7 = !pageLoaded;
          if (pageLoaded) {
            tmp7 = null != demoStatus && null == data.demoStatus;
          }
          tmp6 = tmp7;
        }
        let flag2 = tmp6;
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp2.set;
          const merged = Object.assign(value);
          const data2 = value.data;
          obj2 = { pageLoaded: true, demoStatus, launch: tmp15 };
          const merged1 = Object.assign(data2);
          const launch = data2.launch;
          if (data2.launch.waitForPreviewContent) {
            const obj3 = { waitForPreviewContent: false };
            const merged2 = Object.assign(launch);
            tmp15 = obj3;
          } else {
            tmp15 = launch;
          }
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_IFRAME_MOUNT: function handleFrameIframeMount(arg0) {
    let iframeId;
    let obj2;
    ({ frameId, iframeId } = arg0);
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp4 = metroImportAll(value);
      const tmp = map;
      if (tmp4) {
        let flag2 = value.data.iframeId !== iframeId;
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp.set;
          const merged = Object.assign(value);
          obj2 = { iframeId, demoStatus: undefined, pageLoaded: false, pictureInPictureInteractive: false };
          const merged1 = Object.assign(value.data);
          const merged2 = Object.assign(closure_13);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp4 = flag2;
      }
      flag = tmp4;
    }
    return flag;
  },
  FRAME_IFRAME_UNMOUNT: function handleFrameIframeUnmount(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp5 = metroImportAll(value);
      const tmp2 = map;
      if (tmp5) {
        let flag2 = value.data.iframeId === tmp;
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp2.set;
          const merged = Object.assign(value);
          obj2 = { iframeId: null, pictureInPictureInteractive: false };
          const merged1 = Object.assign(value.data);
          const merged2 = Object.assign(closure_13);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  FRAME_HOST_WINDOW_MOUNT: function handleFrameHostWindowMount(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { hostWindowKey: tmp };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  FRAME_HOST_WINDOW_UNMOUNT: function handleFrameHostWindowUnmount(frameId) {
    let obj2;
    frameId = frameId.frameId;
    let flag = false;
    if (null != frameId) {
      const value = map.get(frameId);
      let tmp5 = metroImportAll(value);
      const tmp2 = map;
      if (tmp5) {
        let flag2 = value.data.hostWindowKey === tmp;
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp2.set;
          const merged = Object.assign(value);
          obj2 = { hostWindowKey: null };
          const merged1 = Object.assign(value.data);
          const result = set(frameId, obj);
          flag2 = true;
        }
        tmp5 = flag2;
      }
      flag = tmp5;
    }
    return flag;
  },
  CHANNEL_SELECT: function handleChannelSelect() {
    let obj2;
    let flag = false;
    if (null != frameId) {
      const value = map.get(tmp);
      let tmp6 = metroImportAll(value);
      const tmp3 = map;
      if (tmp6) {
        let flag2 = tmp2(value.data);
        if (flag2) {
          const obj = { data: obj2 };
          set = tmp3.set;
          const merged = Object.assign(value);
          obj2 = { layoutMode: metroRequire.PIP };
          const merged1 = Object.assign(value.data);
          const result = set(tmp, obj);
          flag2 = true;
        }
        tmp6 = flag2;
      }
      flag = tmp6;
    }
    return flag;
  },
  APPLICATION_FRAME_UPDATE: function handleApplicationFrameUpdate(applicationId) {
    const result = map1.set(applicationId.applicationId, Date.now());
    return false;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    map1.clear();
    return false;
  }
};
const framesStoreClass = new FramesStoreClass(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/frames/FramesStore.tsx");

export default framesStoreClass;
