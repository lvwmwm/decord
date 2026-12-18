// Module ID: 5516
// Function ID: 5517
// Name: getChannelIdForEmbeddedSurface
// Dependencies: [5510, 2]
// Exports: default, getProxyTicketChannelId

// Module 5516 (getChannelIdForEmbeddedSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/utils/getChannelIdForEmbeddedSurface.tsx");

export default function getChannelIdForEmbeddedSurface(type) {
  if (null != type) {
    type = type.type;
    if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN !== type) {
      if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
        if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
          if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL !== type) {
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
              const OVERLAY = tmp(5510).EmbeddedSurfaceType.OVERLAY;
            }
          }
        }
      }
    }
    return type.channelId;
  }
};
export function getProxyTicketChannelId(surface) {
  let channelId;
  if (surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.OVERLAY) {
    channelId = surface.ticketChannelId;
  } else if (null != surface) {
    const type = surface.type;
    if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN !== type) {
      if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
        if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
          if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL !== type) {
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
              const OVERLAY = tmp(5510).EmbeddedSurfaceType.OVERLAY;
            }
          }
        }
      }
    }
    channelId = surface.channelId;
  }
  return channelId;
}
