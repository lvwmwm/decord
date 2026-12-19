// Module ID: 11849
// Function ID: 11850
// Name: MediaPlaybackFacts
// Dependencies: [2]
// Exports: clearMediaPlaybackFactsForTest, getMediaPlaybackFacts, mediaItemIdFromSource, rememberMediaPlaybackFacts, resolveReportedMediaFacts

// Module 11849 (MediaPlaybackFacts)
import size_mod from "module_2" /* 2 */;

let set;

const map = new Map();
const re1 = /\/[^/?#]+\/\d+\/(\d+)\/[^/?#]+/;
let size = size_mod;
let result = size.fileFinishedImporting("modules/messages/MediaPlaybackFacts.tsx");

export function rememberMediaPlaybackFacts(id) {
  let duration_secs;
  let flags;
  id = id.id;
  if (null != id) {
    if ("" !== id) {
      if (map.has(id)) {
        map.delete(id);
      } else if (map.size >= 512) {
        const iter = map.keys();
        const iter2 = iter.next();
        if (!iter2.done) {
          map.delete(iter2.value);
        }
      }
      size = id.size;
      set = map.set;
      if (size == null) {
        size = null;
      }
      const obj = { fileSize: size, fileDurationSec: duration_secs, flags };
      duration_secs = id.duration_secs;
      if (duration_secs == null) {
        duration_secs = null;
      }
      flags = id.flags;
      if (flags == null) {
        flags = null;
      }
      const result = set(id, obj);
    }
  }
}
export function mediaItemIdFromSource(arg0) {
  if (null != arg0) {
    if ("" !== arg0) {
      const match = re1.exec(arg0);
      let tmp3;
      if (match != null) {
        tmp3 = match[1];
      }
      if (tmp3 == null) {
        tmp3 = null;
      }
      return tmp3;
    }
  }
  return null;
}
export function getMediaPlaybackFacts(arg0) {
  let tmp = null;
  if (null != arg0) {
    tmp = null;
    if ("" !== arg0) {
      const match = re1.exec(arg0);
      let tmp4;
      if (match != null) {
        tmp4 = match[1];
      }
      if (tmp4 == null) {
        tmp4 = null;
      }
      tmp = tmp4;
    }
  }
  let tmp5 = null;
  if (null != tmp) {
    let value = map.get(tmp);
    if (value == null) {
      value = null;
    }
    tmp5 = value;
  }
  return tmp5;
}
export function resolveReportedMediaFacts(mediaSource, fileDurationSec) {
  let flags;
  let tmp11;
  let tmp = null;
  if (null != mediaSource) {
    tmp = null;
    if ("" !== mediaSource) {
      const match = re1.exec(mediaSource);
      let tmp4;
      if (match != null) {
        tmp4 = match[1];
      }
      if (tmp4 == null) {
        tmp4 = null;
      }
      tmp = tmp4;
    }
  }
  let tmp5 = null;
  if (null != tmp) {
    let value = map.get(tmp);
    if (value == null) {
      value = null;
    }
    tmp5 = value;
  }
  let tmp8 = null;
  if (null != fileDurationSec) {
    tmp8 = null;
    if (fileDurationSec > 0) {
      tmp8 = fileDurationSec;
    }
  }
  let fileSize;
  if (tmp5 != null) {
    fileSize = tmp5.fileSize;
  }
  if (fileSize == null) {
    fileSize = null;
  }
  const obj = { fileSize, fileDurationSec, attachmentId: tmp11, attachmentFlags: flags };
  fileDurationSec = undefined;
  if (tmp5 != null) {
    fileDurationSec = tmp5.fileDurationSec;
  }
  if (fileDurationSec == null) {
    fileDurationSec = tmp8;
  }
  tmp11 = null;
  if (null != tmp5) {
    tmp11 = tmp;
  }
  flags = undefined;
  if (tmp5 != null) {
    flags = tmp5.flags;
  }
  if (flags == null) {
    flags = null;
  }
  return obj;
}
export function clearMediaPlaybackFactsForTest() {
  map.clear();
}
