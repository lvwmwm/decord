// Module ID: 19026
// Function ID: 19027
// Name: conjureViewPlacement
// Dependencies: [32, 7822, 19027, 12, 2]
// Exports: addConjureViewAppChannel, checkConjureViewPlacement, conjureViewForSurface, conjureViewPlacementCreatedChannels, conjureViewPlacementForPublish, conjureViewPlacementNeeded, conjureViewPlacementToSend, conjureViewPlacementWire, conjureViewRows, initialConjureViewPlacement, withConjureNewViewChannels

// Module 19026 (conjureViewPlacement)
import _mod12 from "module_12" /* 12 */;
import ConjureViewsTypes from "ConjureViewsTypes" /* 7822 */;
import conjureAppChannelNameDefault from "conjureAppChannelName" /* 19027 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let map, set2, set3;

const f117954 = (view) => view.view;
const f117955 = (view) => {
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
  set = new Set(appChannels.map(f117954));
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
  let items;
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
        const first = placed.views[0];
        let id;
        if (first != null) {
          id = first.id;
        }
        if (id == null) {
          id = null;
        }
        ({ activity, voiceChannel, appChannels } = placed.mounts);
        let found = appChannels.filter((view) => set.has(view.view));
        const tmp2 = null != activity && set.has(activity);
        if (!tmp2) {
          const tmp3 = null != voiceChannel && set.has(voiceChannel);
          if (!tmp3) {
            if (0 === found.length) {
              return null;
            }
          }
        }
        const flatMapResult = appChannels.flatMap((view) => {
          let items1;
          if (set.has(view.view)) {
            let items;
            if (null == id) {
              items = [];
            } else {
              const obj = { view: tmp };
              const merged = Object.assign(view);
              items = [obj];
            }
            items1 = items;
          } else {
            items1 = [view];
          }
          return items1;
        });
        let tmp5 = null;
        const tmp4 = null != activity && set.has(activity);
        if (!tmp4) {
          tmp5 = activity;
        }
        let obj = { activity: tmp5, voice_channel: tmp7, app_channels: flatMapResult.map((name) => ({ name: name.name, view: name.view })) };
        tmp7 = null;
        const tmp6 = null != voiceChannel && set.has(voiceChannel);
        if (!tmp6) {
          tmp7 = voiceChannel;
        }
        const obj2 = { wire: obj, moved: items, dropped: obj3 };
        if (null == id) {
          items = [];
        } else {
          items = found.map((item) => {
            const obj = { view: id };
            const merged = Object.assign(item);
            return obj;
          });
        }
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
        if (null != id) {
          found = [];
        }
        return obj2;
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
  const f117949 = (name) => {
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
  const f143505 = (suggestedSurfaces) => {
    suggestedSurfaces = suggestedSurfaces.suggestedSurfaces;
    return suggestedSurfaces.includes(app_channel);
  };
  ({ personal, live, channelName } = buildAppChannels);
  if (channelName === undefined) {
    channelName = function s() {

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
        const first1 = views.filter(f143505)[0];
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
          const first2 = views.filter(f143505)[0];
          let id1;
          if (first2 != null) {
            id1 = first2.id;
          }
          if (id1 == null) {
            id1 = null;
          }
          const app_channel = "app_channel";
          let found = views.filter(f143505);
          if (null == id) {
            if (null == id1) {
              tmp7 = null;
            }
          }
          let obj = { activity: id, voiceChannel: id1, appChannels: flatMapResult.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS) };
          const _Set = Set;
          const self = this;
          const self2 = this;
          set = new Set();
          tmp7 = obj;
          flatMapResult = found.flatMap(f117949);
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
            obj3.appChannels = items.flatMap(f117949);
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
              const obj5 = { appChannels: items1.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS) };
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
  substr = appChannels1.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS);
  tmp7 = obj6;
}
export function withConjureNewViewChannels(appChannels, views) {
  let items;
  appChannels = appChannels.appChannels;
  const self = this;
  set = new Set(appChannels.map(f117954));
  if (null != appChannels.activity) {
    set.add(appChannels.activity);
  }
  if (null != appChannels.voiceChannel) {
    set.add(appChannels.voiceChannel);
  }
  let newViewChannels = views.newViewChannels;
  if (newViewChannels == null) {
    newViewChannels = [];
  }
  const found = newViewChannels.filter((view) => !set.has(view.view));
  let tmp3 = appChannels;
  if (0 !== found.length) {
    let obj = { appChannels: items.slice(0, set(7822).CONJURE_MAX_VIEW_APP_CHANNELS) };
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
    tmp3 = obj;
  }
  return tmp3;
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
      set = new Set(appChannels.map(f117954));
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
export function conjureViewRows(first1, views1, appChannels1, set) {
  const f136666 = (view) => view.view === view;
  const f136667 = (existing) => {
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
  const f136668 = (item) => {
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
  if (set === undefined) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  set2 = undefined;
  let appChannels = first1.appChannels;
  const set1 = new Set(appChannels.map(f117954));
  if (null != first1.activity) {
    set1.add(first1.activity);
  }
  if (null != first1.voiceChannel) {
    set1.add(first1.voiceChannel);
  }
  set2 = new Set(views1.map((id) => id.id));
  appChannels1 = first1.appChannels;
  set3 = new Set(appChannels1.map(f117954));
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
      const found = appChannels.filter(f136666);
      const obj = { view: id, name, missing: false, channels: found.map(f136667), createsChannel: found.some(f136668) };
      if (set.has(id)) {
        if (0 === found.length) {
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
      const found = appChannels.filter(f136666);
      const obj = { view, name: view, missing: true, channels: found.map(f136667), createsChannel: found.some(f136668) };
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
  const obj = { activity: activity.activity, voice_channel: activity.voiceChannel, app_channels: appChannels.map(f117955) };
  appChannels = activity.appChannels;
  return obj;
}
export function conjureViewPlacementToSend(first1, arg1, arg2) {
  let appChannels;
  let appChannels1;
  let live;
  let placed;
  const obj = { activity: first1.activity, voice_channel: first1.voiceChannel, app_channels: appChannels1.map(f117955) };
  appChannels1 = first1.appChannels;
  ({ live, placed } = arg2);
  if (live) {
    let tmp5;
    if (!placed) {
      ({ activity: null, voice_channel: null, app_channels: appChannels.map(f117955) });
      ({ activity: obj2.activity, voiceChannel: obj2.voice_channel, appChannels } = arg1);
      const isEqual = _mod12.isEqual;
      _mod12;
      tmp5 = null;
    }
    return tmp5;
  }
  tmp5 = obj;
}
export { conjureViewPlacementForMissingViews };
export function conjureViewPlacementForPublish(placed) {
  let appChannels;
  let app_channels;
  let app_channels2;
  let items1;
  let items3;
  const f117950 = (view) => view.view;
  const f117951 = (view) => !set.has(view.view);
  const f117952 = (name) => ({ name: name.name, view: name.view });
  if (null != placed) {
    if (placed.placed) {
      const tmp3 = conjureViewPlacementForMissingViews(placed);
      if (null != tmp3) {
        const wire = tmp3.wire;
        const _Set = Set;
        const items = [, ];
        ({ activity: arr4[0], voice_channel: arr4[1], app_channels } = wire);
        HermesBuiltin.arraySpread(items, app_channels.map(f117950), 2);
        const self = this;
        const self2 = this;
        set = new Set(items);
        let newViewChannels = placed.newViewChannels;
        if (newViewChannels == null) {
          newViewChannels = [];
        }
        const found = newViewChannels.filter(f117951);
        let tmp20 = wire;
        if (0 !== found.length) {
          const obj2 = { app_channels: items1.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) };
          const merged = Object.assign(wire);
          items1 = [];
          const arraySpreadResult6 = HermesBuiltin.arraySpread(items1, wire.app_channels, 0);
          HermesBuiltin.arraySpread(items1, found.map(f117952), arraySpreadResult6);
          tmp20 = obj2;
        }
        return tmp20;
      } else {
        const obj5 = { activity: null, voice_channel: null, app_channels: appChannels.map((name) => ({ name: name.name, view: name.view })) };
        ({ activity: obj3.activity, voiceChannel: obj3.voice_channel, appChannels } = placed.mounts);
        const _Set2 = Set;
        const items2 = [, ];
        ({ activity: arr8[0], voice_channel: arr8[1], app_channels: app_channels2 } = obj5);
        HermesBuiltin.arraySpread(items2, app_channels2.map(f117950), 2);
        const self3 = this;
        const self4 = this;
        new Set(items2);
        let newViewChannels1 = placed.newViewChannels;
        if (newViewChannels1 == null) {
          newViewChannels1 = [];
        }
        const found1 = newViewChannels1.filter(f117951);
        let tmp4 = obj5;
        if (0 !== found1.length) {
          const obj = { app_channels: items3.slice(0, ConjureViewsTypes.CONJURE_MAX_VIEW_APP_CHANNELS) };
          const merged1 = Object.assign(obj5);
          items3 = [];
          const arraySpreadResult9 = HermesBuiltin.arraySpread(items3, obj5.app_channels, 0);
          HermesBuiltin.arraySpread(items3, found1.map(f117952), arraySpreadResult9);
          tmp4 = obj;
        }
        return tmp4;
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
