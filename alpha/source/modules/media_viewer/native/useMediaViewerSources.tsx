// Module ID: 8916
// Function ID: 8917
// Name: useMediaViewerSources
// Dependencies: [5831, 2]
// Exports: removeSpoiler, setMediaViewerSources, toggleSpoiler, updateMediaViewerSources

// Module 8916 (useMediaViewerSources)
import ZustandStore from "ZustandStore" /* 5831 */;
import size from "module_2" /* 2 */;

let set;

const zustandStore = ZustandStore.createZustandStore(() => {
  const obj = { sources: [], userRevealedIndexes: new Set() };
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
  zustandStore.setState({ sources, userRevealedIndexes: set });
}
export function updateMediaViewerSources(mediaViewerSources) {
  const obj = { sources: mediaViewerSources };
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
