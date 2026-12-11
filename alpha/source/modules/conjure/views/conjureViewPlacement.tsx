// Module ID: 19052
// Function ID: 19053
// Name: conjureViewPlacement
// Dependencies: [32, 7827, 19053, 12, 2]
// Exports: addConjureViewAppChannel, checkConjureViewPlacement, conjureViewForSurface, conjureViewPlacementCreatedChannels, conjureViewPlacementCreatedRows, conjureViewPlacementForPublish, conjureViewPlacementNeeded, conjureViewPlacementToSend, conjureViewPlacementWire, conjureViewRows, initialConjureViewPlacement, withConjureNewViewChannels

// Module 19052 (conjureViewPlacement)
import ConjureViewsTypes from "ConjureViewsTypes" /* 7827 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 19053 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let map, set2, set3;

const f118120 = (view) => view.view;
function addConjureViewAppChannelForView(appChannels, views1, id) {
  let items;
  let sum;
  let closure_0 = id;
  let tmp2 = require;
  if (appChannels.appChannels.length >= ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    return appChannels;
  } else {
    const found = views1.find((id) => id.id === closure_0);
    let tmp19 = appChannels;
    if (null != found) {
      const obj = { appChannels: items };
      const merged = Object.assign(appChannels);
      items = [];
      const items1 = [, ];
      const str5 = found.name;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, appChannels.appChannels, 0);
      items1[0] = str5.trim();
      items1[1] = found.id;
      let found1 = items1.find((item) => {
        let tmp2 = "" !== conjureAppChannelNameDefault(item);
        const tmp = dependencyMap;
        if (tmp2) {
          tmp2 = item.length <= require("ConjureViewsTypes").CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        }
        return tmp2;
      });
      if (null == found1) {
        const str6 = found.name;
        const tmp29 = conjureAppChannelNameDefault;
        const tmp29Result = tmp29(str6.trim());
        const tmp31 = conjureAppChannelNameDefault(found.id);
        let arr = tmp29Result;
        if ("" === tmp29Result) {
          let str = "app";
          if ("" !== tmp31) {
            str = tmp31;
          }
          arr = str;
        }
        const CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH = ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
        let substr = arr;
        if (arr.length > CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
          let diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
          if (CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH > 0) {
            diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
            if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) >= 55296) {
              diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
              if (arr.charCodeAt(CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1) <= 56319) {
                diff = CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - 1;
              }
            }
          }
          substr = arr.slice(0, diff);
        }
        found1 = substr;
      }
      appChannels = appChannels.appChannels;
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(appChannels.map((item) => {
        let existing;
        let name;
        ({ name, existing } = item);
        let recordedName;
        const tmp = conjureAppChannelNameDefault;
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name.trim();
        }
        return tmp(recordedName);
      }));
      let num4 = 2;
      let tmp9 = found1;
      if (set.has(conjureAppChannelNameDefault(found1))) {
        while (true) {
          let _HermesInternal = HermesInternal;
          let combined = " " + num4;
          let _Math = Math;
          let bound = Math.max(1, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH - combined.length);
          let substr1 = found1;
          if (found1.length > bound) {
            let diff1 = bound;
            if (bound > 0) {
              diff1 = bound;
              if (found1.charCodeAt(bound - 1) >= 55296) {
                diff1 = bound;
                if (found1.charCodeAt(bound - 1) <= 56319) {
                  diff1 = bound - 1;
                }
              }
            }
            substr1 = found1.slice(0, diff1);
          }
          let _HermesInternal2 = HermesInternal;
          let combined1 = "" + substr1.trimEnd() + combined;
          tmp9 = combined1;
          if (!set.has(conjureAppChannelNameDefault(combined1))) {
            break;
          } else {
            num4 = num4 + 1;
            continue;
          }
        }
      }
      const obj2 = { key: "channel-" + sum, name: tmp9, view: id };
      sum = c4 + 1;
      c4 = sum;
      const _HermesInternal3 = HermesInternal;
      id = found.id;
      items[arraySpreadResult] = obj2;
      tmp19 = obj;
    }
    return tmp19;
  }
}
function placedViewIds(appChannels) {
  appChannels = appChannels.appChannels;
  set = new Set(appChannels.map(f118120));
  if (null != appChannels.activity) {
    set.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set.add(appChannels.voiceChannel);
  }
  return set;
}
function sentName(nextResult) {
  let existing;
  let name;
  ({ name, existing } = nextResult);
  let recordedName;
  if (existing != null) {
    recordedName = existing.recordedName;
  }
  if (recordedName == null) {
    recordedName = name.trim();
  }
  return recordedName;
}
function conjureViewPlacementForMissingViews(placed) {
  let activity;
  let appChannels;
  let found1;
  let obj3;
  let tmp11;
  let tmp7;
  let voiceChannel;
  if (null != placed) {
    if (placed.placed) {
      if (0 !== placed.missingViews.length) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set(placed.missingViews);
        ({ activity, voiceChannel, appChannels } = placed.mounts);
        const found = appChannels.filter((view) => set.has(view.view));
        const tmp = null != activity && set.has(activity);
        if (!tmp) {
          let tmp3;
          const tmp2 = null != voiceChannel && set.has(voiceChannel);
          if (!tmp2) {
            tmp3 = null;
          }
          return tmp3;
        }
        let tmp5 = null;
        const tmp4 = null != activity && set.has(activity);
        if (!tmp4) {
          tmp5 = activity;
        }
        const obj = { activity: tmp5, voice_channel: tmp7, app_channels: found1.map((name) => ({ name: name.name, view: name.view })) };
        tmp7 = null;
        const tmp6 = null != voiceChannel && set.has(voiceChannel);
        if (!tmp6) {
          tmp7 = voiceChannel;
        }
        const obj2 = { wire: obj, dropped: obj3 };
        found1 = appChannels.filter((view) => !set.has(view.view));
        let tmp9 = null;
        const tmp8 = null != activity && set.has(activity);
        if (tmp8) {
          tmp9 = activity;
        }
        obj3 = { activity: tmp9, voiceChannel: tmp11, appChannels: found };
        tmp11 = null;
        const tmp10 = null != voiceChannel && set.has(voiceChannel);
        if (tmp10) {
          tmp11 = voiceChannel;
        }
        tmp3 = obj2;
      }
    }
  }
  return null;
}
let c4 = 0;
let result = size.fileFinishedImporting("modules/conjure/views/conjureViewPlacement.tsx");

export function initialConjureViewPlacement(views, buildAppChannels) {
  let channelName;
  let flatMapResult;
  let items1;
  let live;
  let personal;
  let substr;
  const f118113 = (name) => {
    let id;
    let items1;
    const items = [, ];
    const str = name.name;
    items[0] = str.trim();
    items[1] = name.id;
    const found = items.find((item) => {
      const tmp2 = closure_2_1(closure_2_2[2])(item);
      let tmp3 = "" !== tmp2;
      const tmp = closure_2_2;
      if (tmp3) {
        tmp3 = item.length <= set1(tmp[1]).CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH;
      }
      if (tmp3) {
        tmp3 = !set.has(tmp2);
      }
      return tmp3;
    });
    if (null == found) {
      items1 = [];
    } else {
      let tmp2 = set1;
      let tmp3 = importDefault;
      set1.add(conjureAppChannelNameDefault(found));
      const obj = { key: "channel-" + sum, name: found, view: id };
      sum = sum + 1;
      const _HermesInternal = HermesInternal;
      id = name.id;
      items1 = [obj];
    }
    return items1;
  };
  const f143738 = (suggestedSurfaces) => {
    suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
    return suggestedSurfaces.includes(app_channel);
  };
  ({ personal, live, channelName } = buildAppChannels);
  if (channelName === undefined) {
    channelName = function c() {

    };
  }
  buildAppChannels = buildAppChannels.buildAppChannels;
  if (buildAppChannels === undefined) {
    buildAppChannels = [];
  }
  let tmp = _slicedToArray;
  const first = _slicedToArray(views.views, 1)[0];
  if (!views.placed) {
    if (!live) {
      let activity;
      let tmp7;
      let tmp18;
      let tmp3 = null;
      if (null != first) {
        views = views.views;
        activity = "activity";
        const first1 = views.filter(f143738)[0];
        let id;
        if (first1 != null) {
          id = first1.id;
        }
        if (id == null) {
          id = null;
        }
        if (personal) {
          let tmp13 = null;
          if (null != id) {
            let obj2 = { activity: id, voiceChannel: null, appChannels: [] };
            tmp13 = obj2;
          }
          tmp7 = tmp13;
        } else {
          let str = "voice_channel";
          const voice_channel = "voice_channel";
          const first2 = views.filter(f143738)[0];
          let id1;
          if (first2 != null) {
            id1 = first2.id;
          }
          if (id1 == null) {
            id1 = null;
          }
          const app_channel = "app_channel";
          let found = views.filter(f143738);
          if (null == id) {
            if (null == id1) {
              tmp7 = null;
            }
          }
          let obj = { activity: id, voiceChannel: id1, appChannels: flatMapResult.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS) };
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set();
          tmp7 = obj;
          flatMapResult = found.flatMap(f118113);
        }
        if (tmp7 == null) {
          let tmp17;
          const obj3 = { activity: null, voiceChannel: null, appChannels: null };
          if (personal) {
            obj3.activity = first.id;
            obj3.appChannels = [];
            tmp17 = obj3;
          } else {
            let items = [first];
            const _Set2 = Set;
            const self3 = this;
            const self4 = this;
            const set1 = new Set();
            obj3.appChannels = items.flatMap(f118113);
            tmp17 = obj3;
          }
          tmp7 = tmp17;
        }
      }
      if (personal) {
        activity = tmp7.activity;
        if (activity == null) {
          const first3 = tmp7.appChannels[0];
          let view;
          if (first3 != null) {
            view = first3.view;
          }
          activity = view;
        }
        if (activity == null) {
          activity = null;
        }
        tmp18 = { activity, voiceChannel: null, appChannels: [] };
        const obj4 = { activity, voiceChannel: null, appChannels: [] };
      } else {
        tmp18 = tmp7;
        if (live) {
          tmp18 = tmp7;
          if (!views.placed) {
            const views1 = views.views;
            set2 = undefined;
            set3 = undefined;
            const first4 = tmp(views1, 1)[0];
            let tmp21 = tmp7;
            if (null != first4) {
              const _Set3 = Set;
              const self5 = this;
              const self6 = this;
              set2 = new Set(views1.map((id) => id.id));
              const _Set4 = Set;
              const appChannels = tmp7.appChannels;
              const self7 = this;
              const self8 = this;
              set3 = new Set(appChannels.map((item) => {
                let existing;
                let name;
                ({ name, existing } = item);
                let recordedName;
                const tmp = conjureAppChannelNameDefault;
                if (existing != null) {
                  recordedName = existing.recordedName;
                }
                if (recordedName == null) {
                  recordedName = name.trim();
                }
                return tmp(recordedName);
              }));
              const flatMapResult1 = buildAppChannels.flatMap((name) => {
                const tmp = conjureAppChannelNameDefault(name);
                if ("" !== tmp) {
                  let items;
                  const obj2 = set3;
                  if (!set3.has(tmp)) {
                    obj2.add(tmp);
                    let id = name;
                    if (!set2.has(name)) {
                      id = first4.id;
                    }
                    const obj = { key: "channel-" + sum, name, view: id };
                    sum = sum + 1;
                    const _HermesInternal = HermesInternal;
                    items = [obj];
                  }
                  return items;
                }
                items = [];
              });
              const obj5 = { appChannels: items1.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS) };
              let merged = Object.assign(tmp7);
              items1 = [];
              HermesBuiltin.arraySpread(items1, flatMapResult1, HermesBuiltin.arraySpread(items1, tmp7.appChannels, 0));
              tmp21 = obj5;
            }
            tmp18 = tmp21;
          }
        }
      }
      return tmp18;
    }
  }
  const mounts = views.mounts;
  const appChannels1 = mounts.appChannels;
  const obj6 = {
    activity: mounts.activity,
    voiceChannel: mounts.voiceChannel,
    appChannels: substr.map((name) => {
      name = name.name;
      const view = name.view;
      let tmp = channelName(name.id);
      if (tmp == null) {
        tmp = name;
      }
      const obj = { existing: { currentName: tmp, recordedName: name } };
      const obj2 = { key: "channel-" + sum, name: tmp, view };
      sum = sum + 1;
      const merged = Object.assign(obj2);
      return obj;
    })
  };
  substr = appChannels1.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS);
  tmp7 = obj6;
}
export function withConjureNewViewChannels(appChannels, views) {
  let items;
  appChannels = appChannels.appChannels;
  const self = this;
  set = new Set(appChannels.map((view) => view.view));
  let newViewChannels = views.newViewChannels;
  if (newViewChannels == null) {
    newViewChannels = [];
  }
  const found = newViewChannels.filter((view) => !set.has(view.view));
  let tmp2 = appChannels;
  if (0 !== found.length) {
    let obj = { appChannels: items.slice(0, set(7827).CONJURE_MAX_VIEW_APP_CHANNELS) };
    const merged = Object.assign(appChannels);
    items = [];
    const arraySpreadResult = HermesBuiltin.arraySpread(items, appChannels.appChannels, 0);
    HermesBuiltin.arraySpread(items, found.map((item) => {
      let name;
      let view;
      const obj = { key: "channel-" + sum, name, view };
      sum = sum + 1;
      ({ name, view } = item);
      return obj;
    }), arraySpreadResult);
    tmp2 = obj;
  }
  return tmp2;
}
export function addConjureViewAppChannel(appChannels, arr) {
  if (appChannels.appChannels.length < ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    if (0 !== arr.length) {
      const _Set = Set;
      appChannels = appChannels.appChannels;
      const self = this;
      const self2 = this;
      set = new Set(appChannels.map(f118120));
      if (null != appChannels.activity) {
        set.add(appChannels.activity);
      }
      if (null != appChannels.voiceChannel) {
        set.add(appChannels.voiceChannel);
      }
      let found = arr.find((id) => !set.has(id.id));
      if (found == null) {
        found = arr[0];
      }
      return addConjureViewAppChannelForView(appChannels, arr, found.id);
    }
  }
  return appChannels;
}
export { addConjureViewAppChannelForView };
export function conjureViewRows(first1, views1, items3, set) {
  const f136877 = (view) => view.view === view;
  const f136878 = (key) => {
    let currentName;
    const existing = key.existing;
    const obj = {
      key: key.key,
      name: currentName,
      creates: !closure_1_1.some((name) => {
        let existing;
        let name2;
        name = name.name;
        ({ name: name2, existing } = closure_0);
        let recordedName;
        const tmp = closure_2_1(closure_2_2[2]);
        if (existing != null) {
          recordedName = existing.recordedName;
        }
        if (recordedName == null) {
          recordedName = name2.trim();
        }
        return name === tmp(recordedName);
      })
    };
    currentName = undefined;
    if (existing != null) {
      currentName = existing.currentName;
    }
    if (currentName == null) {
      currentName = closure_1(set[2])(key.name);
    }
    let closure_0 = key;
    return obj;
  };
  const f136879 = (name) => name.name;
  const f136880 = (creates) => creates.creates;
  let closure_1 = items3;
  if (set === undefined) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  set2 = undefined;
  let appChannels = first1.appChannels;
  const set1 = new Set(appChannels.map(f118120));
  if (null != first1.activity) {
    set1.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set1.add(first1.voiceChannel);
  }
  set2 = new Set(views1.map((id) => id.id));
  const appChannels1 = first1.appChannels;
  set3 = new Set(appChannels1.map(f118120));
  if (null != first1.activity) {
    set3.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set3.add(first1.voiceChannel);
  }
  let items = [...set3];
  let found = items.filter((item) => !set2.has(item));
  const items1 = [
    ...views1.map((id) => {
      id = id.id;
      const appChannels = id.appChannels;
      const name = id.name;
      const found = appChannels.filter(f136877);
      const mapped = found.map(f136878);
      const obj = { view: id, name, missing: false, channels: mapped.map(f136879), createsChannel: mapped.some(f136880), appChannels: mapped };
      if (set.has(id)) {
        if (0 === mapped.length) {
          obj.status = "cant_add";
        }
        return obj;
      }
      if (!set1.has(id)) {
        obj.status = "unplaced";
      }
    }),
    ...found.map((view) => {
      first1 = view;
      const appChannels = first1.appChannels;
      const found = appChannels.filter(f136877);
      const mapped = found.map(f136878);
      let obj = { view, name: view, missing: true, channels: mapped.map(f136879), createsChannel: mapped.some(f136880), appChannels: mapped };
      return obj;
    })
  ];
  return items1;
}
export function conjureViewForSurface(activity, activity2, views1) {
  let closure_0 = activity;
  let tmp = "activity" === activity ? activity.activity : activity.voiceChannel;
  let closure_1 = tmp;
  if (null == tmp) {
    let found = views1.find((suggestedSurfaces) => {
      suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
      return suggestedSurfaces.includes(activity);
    });
    if (found == null) {
      found = views1[0];
    }
    let id;
    if (found != null) {
      id = found.id;
    }
    if (id == null) {
      id = null;
    }
    tmp = id;
  }
  return tmp;
}
export function checkConjureViewPlacement(appChannels, arr) {
  set = new Set(arr.map((id) => id.id));
  const tmp2 = placedViewIds(appChannels);
  let closure_1 = tmp2;
  const items = [...tmp2];
  const found = items.filter((item) => !set.has(item));
  map = new Map();
  const set1 = new Set();
  const iter = appChannels.appChannels[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp4 = nextResult;
    let tmp6 = sentName(nextResult);
    let arr3 = tmp6;
    let tmp9 = conjureAppChannelNameDefault(tmp6);
    if ("" === tmp6) {
      let result = map.set(tmp4.key, "empty");
    } else if (arr3.length > ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNEL_NAME_LENGTH) {
      let result1 = map.set(tmp4.key, "too_long");
    } else if ("" === tmp9) {
      let result2 = map.set(tmp4.key, "unusable");
    } else if (set1.has(tmp9)) {
      let result3 = map.set(tmp4.key, "duplicate");
    } else {
      let addResult = set1.add(tmp9);
    }
    continue;
  }
  const obj = { channelErrors: map, missingViews: found, unplacedViews: arr.filter((id) => !set.has(id.id)), blocked: map.size > 0 || found.length > 0 };
  return obj;
}
export function conjureViewPlacementWire(activity) {
  let appChannels;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = null;
  }
  let c0 = tmp;
  const obj = {
    activity: activity.activity,
    voice_channel: activity.voiceChannel,
    app_channels: appChannels.map((view) => {
      let existing;
      let name;
      ({ name, existing } = view);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      const obj = c0;
      if (null != c0) {
        if (view.private) {
          let obj2;
          let closure_0 = view;
          const tmp3 = !obj.some((name) => {
            let existing;
            let name2;
            name = name.name;
            ({ name: name2, existing } = closure_0);
            let recordedName;
            const tmp = closure_2_1(closure_2_2[2]);
            if (existing != null) {
              recordedName = existing.recordedName;
            }
            if (recordedName == null) {
              recordedName = name2.trim();
            }
            return name === tmp(recordedName);
          });
          if (tmp3) {
            obj2 = { name: recordedName, view: view.view, private: true };
          }
          return obj2;
        }
      }
      obj2 = { name: recordedName, view: view.view };
    })
  };
  appChannels = activity.appChannels;
  return obj;
}
export function conjureViewPlacementToSend(first1, arg1, mounted) {
  let appChannels;
  let appChannels1;
  let live;
  let placed;
  mounted = undefined;
  ({ live, placed } = mounted);
  if (mounted === undefined) {
    mounted = null;
  }
  let obj = {
    activity: first1.activity,
    voice_channel: first1.voiceChannel,
    app_channels: appChannels1.map((view) => {
      let existing;
      let name;
      ({ name, existing } = view);
      let recordedName;
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name.trim();
      }
      const obj = c0;
      if (null != c0) {
        if (view.private) {
          let obj2;
          let closure_0 = view;
          const tmp3 = !obj.some((name) => {
            let existing;
            let name2;
            name = name.name;
            ({ name: name2, existing } = closure_0);
            let recordedName;
            const tmp = closure_2_1(closure_2_2[2]);
            if (existing != null) {
              recordedName = existing.recordedName;
            }
            if (recordedName == null) {
              recordedName = name2.trim();
            }
            return name === tmp(recordedName);
          });
          if (tmp3) {
            obj2 = { name: recordedName, view: view.view, private: true };
          }
          return obj2;
        }
      }
      obj2 = { name: recordedName, view: view.view };
    })
  };
  appChannels1 = first1.appChannels;
  const app_channels = obj.app_channels;
  if (live) {
    if (!placed) {
      let tmp6;
      if (!app_channels.some((item) => item.private)) {
        let tmp3 = mounted;
        tmp6 = null;
        let c0 = null;
        ({
          activity: null,
          voice_channel: null,
          app_channels: appChannels.map((view) => {
                  let existing;
                  let name;
                  ({ name, existing } = view);
                  let recordedName;
                  if (existing != null) {
                    recordedName = existing.recordedName;
                  }
                  if (recordedName == null) {
                    recordedName = name.trim();
                  }
                  const obj = c0;
                  if (null != c0) {
                    if (view.private) {
                      let obj2;
                      let closure_0 = view;
                      const tmp3 = !obj.some((name) => {
                        let existing;
                        let name2;
                        name = name.name;
                        ({ name: name2, existing } = closure_0);
                        let recordedName;
                        const tmp = closure_2_1(closure_2_2[2]);
                        if (existing != null) {
                          recordedName = existing.recordedName;
                        }
                        if (recordedName == null) {
                          recordedName = name2.trim();
                        }
                        return name === tmp(recordedName);
                      });
                      if (tmp3) {
                        obj2 = { name: recordedName, view: view.view, private: true };
                      }
                      return obj2;
                    }
                  }
                  obj2 = { name: recordedName, view: view.view };
                })
        });
        ({ activity: obj2.activity, voiceChannel: obj2.voice_channel, appChannels } = arg1);
        const isEqual = mounted(12).isEqual;
        mounted(12);
      }
      return tmp6;
    }
  }
  tmp6 = obj;
}
export { conjureViewPlacementForMissingViews };
export function conjureViewPlacementForPublish(placed) {
  let appChannels;
  let items;
  let items1;
  const f118114 = (view) => view.view;
  const f118115 = (view) => !set.has(view.view);
  const f118116 = (name) => ({ name: name.name, view: name.view });
  if (null != placed) {
    if (placed.placed) {
      const tmp2 = conjureViewPlacementForMissingViews(placed);
      if (null != tmp2) {
        const wire = tmp2.wire;
        const _Set = Set;
        const app_channels = wire.app_channels;
        const self = this;
        const self2 = this;
        set = new Set(app_channels.map(f118114));
        let newViewChannels = placed.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter(f118115);
        let tmp16 = wire;
        if (0 !== found.length) {
          const obj2 = { app_channels: items.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) };
          const merged = Object.assign(wire);
          items = [];
          const arraySpreadResult = HermesBuiltin.arraySpread(items, wire.app_channels, 0);
          HermesBuiltin.arraySpread(items, found.map(f118116), arraySpreadResult);
          tmp16 = obj2;
        }
        return tmp16;
      } else {
        const obj5 = { activity: null, voice_channel: null, app_channels: appChannels.map((name) => ({ name: name.name, view: name.view })) };
        ({ activity: obj3.activity, voiceChannel: obj3.voice_channel, appChannels } = placed.mounts);
        const _Set2 = Set;
        const app_channels1 = obj5.app_channels;
        const self3 = this;
        const self4 = this;
        new Set(app_channels1.map(f118114));
        let newViewChannels1 = placed.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        const found1 = newViewChannels1.filter(f118115);
        let tmp3 = obj5;
        if (0 !== found1.length) {
          const obj = { app_channels: items1.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) };
          const merged1 = Object.assign(obj5);
          items1 = [];
          const arraySpreadResult5 = HermesBuiltin.arraySpread(items1, obj5.app_channels, 0);
          HermesBuiltin.arraySpread(items1, found1.map(f118116), arraySpreadResult5);
          tmp3 = obj;
        }
        return tmp3;
      }
    }
  }
  return null;
}
export function conjureViewPlacementNeeded(views) {
  let tmp = null != views;
  if (tmp) {
    const placed = views.placed;
    let tmp2 = !placed;
    if (placed) {
      tmp2 = views.missingViews.length > 0;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function conjureViewPlacementCreatedChannels(draft, appChannels) {
  appChannels = draft.appChannels;
  return appChannels.filter((item) => {
    appChannels = item;
    return !appChannels.some((name) => {
      let existing;
      let name2;
      name = name.name;
      ({ name: name2, existing } = closure_0);
      let recordedName;
      const tmp = closure_2_1(closure_2_2[2]);
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name2.trim();
      }
      return name === tmp(recordedName);
    });
  }).length;
}
export function conjureViewPlacementCreatedRows(first1, items4) {
  const appChannels = first1.appChannels;
  const found = appChannels.filter((item) => {
    items4 = item;
    return !items4.some((name) => {
      let existing;
      let name2;
      name = name.name;
      ({ name: name2, existing } = closure_0);
      let recordedName;
      const tmp = closure_2_1(closure_2_2[2]);
      if (existing != null) {
        recordedName = existing.recordedName;
      }
      if (recordedName == null) {
        recordedName = name2.trim();
      }
      return name === tmp(recordedName);
    });
  });
  return found.map((key) => {
    let flag;
    const obj = { key: key.key, label: "#" + conjureAppChannelNameDefault(key.name), isPrivate: flag };
    flag = key.private;
    if (flag == null) {
      flag = false;
    }
    return obj;
  });
}
