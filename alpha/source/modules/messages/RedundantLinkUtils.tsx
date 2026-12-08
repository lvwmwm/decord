// Module ID: 8527
// Function ID: 8528
// Name: RedundantLinkUtils
// Dependencies: [6503, 6502, 5808, 8528, 2]
// Exports: hasOnlySimpleEmbed, isRedundantLink, isSingleLinkContent, readContentLinks

// Module 8527 (RedundantLinkUtils)
import findCodedLinks from "findCodedLinks" /* 5808 */;
import EmbedUtils from "EmbedUtils" /* 6502 */;
import EmbedConstants from "EmbedConstants" /* 6503 */;
import size from "module_2" /* 2 */;

const SIMPLE_EMBED_TYPES = EmbedConstants.SIMPLE_EMBED_TYPES;
const result = size.fileFinishedImporting("modules/messages/RedundantLinkUtils.tsx");

export const NO_LINK_CONTENT = { linkCount: 0, onlyLinks: false };
export function readContentLinks(found1, isLinkNode) {
  let linkCount = 0;
  const iter = found1[Symbol.iterator]();
  while (iter !== undefined) {
    if (isLinkNode(iter.next())) {
      linkCount = linkCount + 1;
      continue;
    } else {
      let obj = { linkCount, onlyLinks: false };
      iter.return();
      return obj;
    }
  }
  return { linkCount, onlyLinks: true };
}
export function hasOnlySimpleEmbed(embeds) {
  if (1 !== embeds.length) {
    return false;
  } else {
    const first = embeds[0];
    let hasItem = SIMPLE_EMBED_TYPES.has(first.type);
    if (hasItem) {
      const obj = EmbedUtils;
      hasItem = obj.isEmbedInline(first);
    }
    return hasItem;
  }
}
export function isSingleLinkContent(contentLinks) {
  const onlyLinks = contentLinks.onlyLinks && 1 === tmp;
  return onlyLinks;
}
export function isRedundantLink(target, arg1) {
  let onlyLinkContent;
  let stripGameServerShareLinks;
  ({ onlyLinkContent, stripGameServerShareLinks } = arg1);
  let tmp = !onlyLinkContent;
  if (onlyLinkContent) {
    const obj = findCodedLinks;
    tmp = null == obj.parseQuestsEmbedCode(target);
  }
  let tmp5 = !tmp;
  if (tmp) {
    if (onlyLinkContent) {
      const obj2 = findCodedLinks;
      const tmp6 = require;
      if (null != obj2.parseGameOrganizationInviteCode(target)) {
        const tmp6Result = tmp6(8528);
        stripGameServerShareLinks = tmp6Result.getLinkedGameOrgInvitesEnabled("redundant_link");
      }
      tmp5 = stripGameServerShareLinks;
    }
    if (stripGameServerShareLinks) {
      const obj3 = findCodedLinks;
      stripGameServerShareLinks = null != obj3.parseGameServerShareCode(target);
    }
  }
  return tmp5;
}
