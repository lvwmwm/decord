// Module ID: 7963
// Function ID: 7964
// Name: getGuildIdForEmbeddedSurface
// Dependencies: [5579, 2]
// Exports: default

// Module 7963 (getGuildIdForEmbeddedSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/embedded_apps/utils/getGuildIdForEmbeddedSurface.tsx");

export default function getGuildIdForEmbeddedSurface(type) {
  if (null != type) {
    type = type.type;
    if (EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN !== type) {
      if (EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL !== type) {
        if (EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL !== type) {
          if (EmbeddedSurfaceType.EmbeddedSurfaceType.INTERACTION_MODAL !== type) {
            if (EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO !== type) {
              const OVERLAY = tmp(5579).EmbeddedSurfaceType.OVERLAY;
            }
          }
        }
      }
    }
    return type.guildId;
  }
};
