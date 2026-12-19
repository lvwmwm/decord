// Module ID: 8988
// Function ID: 8989
// Name: useMediaViewerSources
// Dependencies: [5897, 2]
// Exports: prependMediaViewerSources, removeSpoiler, setMediaViewerSources, toggleSpoiler, updateMediaViewerSources

// Module 8988 (useMediaViewerSources)
import ZustandStore from "ZustandStore" /* 5897 */;
import size from "module_2" /* 2 */;

let set;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { sources: [], firstIndex: 0, userRevealedIndexes: new Set() };
  new Set();
  return obj;
});
const result = size.fileFinishedImporting("modules/media_viewer/native/useMediaViewerSources.tsx");

export const MediaViewerSourcesStore = zustandStore;
export function setMediaViewerSources(initialIndex) {
  initialIndex = initialIndex.initialIndex;
  const sources = initialIndex.sources;
  if (initialIndex === undefined) {
    initialIndex = null;
  }
  if (null != initialIndex) {
    const _Set2 = Set;
    const items = [initialIndex];
    const self3 = this;
    const self4 = this;
    set = new Set(items);
  } else {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set();
  }
  zustandStore.setState({ sources, firstIndex: 0, userRevealedIndexes: set });
}
export function prependMediaViewerSources(mediaViewerSources) {
  let items;
  const state = zustandStore.getState();
  const sources = state.sources;
  const obj = { sources: items, firstIndex: state.firstIndex - mediaViewerSources.length };
  items = [...sources];
  zustandStore.setState(obj);
}
export function updateMediaViewerSources(items) {
  const obj = { sources: items };
  zustandStore.setState(obj);
}
export function removeSpoiler(arg0) {
  const field = zustandStore.getField("userRevealedIndexes");
  const obj = zustandStore;
  if (!field.has(arg0)) {
    const _Set = Set;
    const self = this;
    const self2 = this;
    set = new Set(field);
    set.add(arg0);
    const obj2 = { userRevealedIndexes: set };
    obj.setState(obj2);
  }
}
export function toggleSpoiler(index) {
  set = new Set(zustandStore.getField("userRevealedIndexes"));
  const obj = zustandStore;
  if (set.has(index)) {
    set.delete(index);
  } else {
    set.add(index);
  }
  obj.setState({ userRevealedIndexes: set });
}
