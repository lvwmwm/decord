// Module ID: 6634
// Function ID: 6635
// Name: findComponentMedia
// Dependencies: [2124, 6249, 6250, 2]

// Module 6634 (findComponentMedia)
import Server from "Server" /* 2124 */;
import getComponentChildren from "getComponentChildren" /* 6249 */;
import MediaTypes from "MediaTypes" /* 6250 */;
import size from "module_2" /* 2 */;

let type;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/findComponentMedia.tsx");
function findComponentMedia(arg0) {
  let obj = arg0;
  if (!Array.isArray(arg0)) {
    let items = [arg0];
    obj = items;
  }
  const flatMapResult = obj.flatMap((type) => {
    let mapped;
    type = type.type;
    if (Server.ComponentType.THUMBNAIL === type) {
      const items = [type.media];
      mapped = items;
    } else if (Server.ComponentType.MEDIA_GALLERY === type) {
      const items1 = type.items;
      mapped = items1.map((media) => media.media);
    } else if (Server.ComponentType.FILE === type) {
      const items2 = [type.file];
      mapped = items2;
    } else {
      mapped = [];
      const type2 = type.type;
    }
    const items3 = [...mapped];
    const tmp2Result = getComponentChildren;
    const componentChildren = tmp2Result.getComponentChildren(type);
    HermesBuiltin.arraySpread(items3, componentChildren.flatMap(findComponentMedia), tmp4);
    return items3;
  });
  return flatMapResult.map((item) => {
    let toUnfurledMediaItemResult = item;
    if ("proxy_url" in item) {
      const obj = MediaTypes;
      toUnfurledMediaItemResult = obj.toUnfurledMediaItem(item);
    }
    return toUnfurledMediaItemResult;
  });
}

export default findComponentMedia;
