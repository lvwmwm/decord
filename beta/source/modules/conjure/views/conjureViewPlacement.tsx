// Module ID: 18920
// Function ID: 18921
// Name: conjureViewPlacement
// Dependencies: [32, 7769, 18921, 12, 2]
// Exports: addConjureViewAppChannel, checkConjureViewPlacement, conjureViewForSurface, conjureViewPlacementCreatedChannels, conjureViewPlacementNeeded, conjureViewPlacementToSend, conjureViewPlacementWire, conjureViewRows, initialConjureViewPlacement

// Module 18920 (conjureViewPlacement)
import _mod12 from "module_12" /* 12 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 7769 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 18921 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map, set, set2, set3;

const f117366 = (view) => view.view;
const f117367 = (view) => {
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
  return { name: recordedName, view: view.view };
};
function placedViewIds(appChannels) {
  appChannels = appChannels.appChannels;
  set = new Set(appChannels.map(f117366));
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
let c4 = 0;
let result = size.fileFinishedImporting("modules/conjure/views/conjureViewPlacement.tsx");

export function initialConjureViewPlacement(views, buildAppChannels) {
  let channelName;
  let flatMapResult;
  let items1;
  let live;
  let personal;
  let substr;
  const f117364 = (name) => {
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
  const f142782 = (suggestedSurfaces) => {
    suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
    return suggestedSurfaces.includes(app_channel);
  };
  ({ personal, live, channelName } = buildAppChannels);
  if (channelName === undefined) {
    channelName = function u() {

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
        const first1 = views.filter(f142782)[0];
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
          const first2 = views.filter(f142782)[0];
          let id1;
          if (first2 != null) {
            id1 = first2.id;
          }
          if (id1 == null) {
            id1 = null;
          }
          const app_channel = "app_channel";
          let found = views.filter(f142782);
          if (null == id) {
            if (null == id1) {
              tmp7 = null;
            }
          }
          let obj = { activity: id, voiceChannel: id1, appChannels: flatMapResult.slice(0, set(7769).CONJURE_MAX_VIEW_APP_CHANNELS) };
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set();
          tmp7 = obj;
          flatMapResult = found.flatMap(f117364);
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
            obj3.appChannels = items.flatMap(f117364);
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
              const obj5 = { appChannels: items1.slice(0, set(7769).CONJURE_MAX_VIEW_APP_CHANNELS) };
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
  substr = appChannels1.slice(0, set(7769).CONJURE_MAX_VIEW_APP_CHANNELS);
  tmp7 = obj6;
}
export function addConjureViewAppChannel(appChannels, arr) {
  let id;
  let items;
  let sum;
  let tmp = dependencyMap;
  if (appChannels.appChannels.length < ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) {
    if (0 !== arr.length) {
      const _Set2 = Set;
      appChannels = appChannels.appChannels;
      const self4 = this;
      const self3 = this;
      set = new Set(appChannels.map(f117366));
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
      const obj = { appChannels: items };
      const merged = Object.assign(appChannels);
      items = [];
      const name = found.name;
      const appChannels1 = appChannels.appChannels;
      const _Set = Set;
      const self = this;
      const self2 = this;
      const arraySpreadResult = HermesBuiltin.arraySpread(items, appChannels.appChannels, 0);
      let num2 = 2;
      let tmp12 = name;
      const set1 = new Set(appChannels1.map((item) => {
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
      if (set1.has(conjureAppChannelNameDefault(name))) {
        const _HermesInternal = HermesInternal;
        const combined = "" + name + " " + num2;
        tmp12 = combined;
        while (tmp14(conjureAppChannelNameDefault(combined))) {
          num2 = num2 + 1;
          continue;
        }
      }
      const obj2 = { key: "channel-" + sum, name: tmp12, view: id };
      sum = c4 + 1;
      c4 = sum;
      const _HermesInternal2 = HermesInternal;
      id = found.id;
      items[arraySpreadResult] = obj2;
      return obj;
    }
  }
  return appChannels;
}
export function conjureViewRows(appChannels, views1, appChannels1) {
  const f135971 = (view) => view.view === view;
  const f135972 = (existing) => {
    existing = existing.existing;
    let currentName;
    if (existing != null) {
      currentName = existing.currentName;
    }
    if (currentName == null) {
      currentName = appChannels1(set[2])(existing.name);
    }
    return currentName;
  };
  const f135973 = (item) => {
    let closure_0 = item;
    return !appChannels1.some((name) => {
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
  };
  let closure_1 = appChannels1;
  set = new Set(views1.map((id) => id.id));
  appChannels = appChannels.appChannels;
  const set1 = new Set(appChannels.map(f117366));
  if (null != appChannels.activity) {
    set1.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set1.add(appChannels.voiceChannel);
  }
  const items = [...set1];
  let found = items.filter((item) => !set.has(item));
  const items1 = [
    ...views1.map((id) => {
      id = id.id;
      appChannels = id.appChannels;
      const name = id.name;
      const found = appChannels.filter(f135971);
      const obj = { view: id, name, missing: false, channels: found.map(f135972), createsChannel: found.some(f135973) };
      return obj;
    }),
    ...found.map((view) => {
      appChannels = view;
      appChannels = appChannels.appChannels;
      const found = appChannels.filter(f135971);
      const obj = { view, name: view, missing: true, channels: found.map(f135972), createsChannel: found.some(f135973) };
      return obj;
    })
  ];
  return items1;
}
export function conjureViewForSurface(activity, first1, views1) {
  let closure_0 = activity;
  let tmp = "activity" === activity ? first1.activity : first1.voiceChannel;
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
  const obj = { activity: activity.activity, voice_channel: activity.voiceChannel, app_channels: appChannels.map(f117367) };
  appChannels = activity.appChannels;
  return obj;
}
export function conjureViewPlacementToSend(activity, first1, arg2) {
  let appChannels;
  let appChannels1;
  let live;
  let placed;
  const obj = { activity: activity.activity, voice_channel: activity.voiceChannel, app_channels: appChannels1.map(f117367) };
  appChannels1 = activity.appChannels;
  ({ live, placed } = arg2);
  if (live) {
    let tmp5;
    if (!placed) {
      ({ activity: null, voice_channel: null, app_channels: appChannels.map(f117367) });
      ({ activity: obj2.activity, voiceChannel: obj2.voice_channel, appChannels } = first1);
      const isEqual = _mod12.isEqual;
      _mod12;
      tmp5 = null;
    }
    return tmp5;
  }
  tmp5 = obj;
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
