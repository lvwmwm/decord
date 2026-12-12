// Module ID: 7826
// Function ID: 7827
// Name: prefetchConjurePreviewFrame
// Dependencies: [7813, 7819, 5423, 7827, 5435, 7830, 7831, 7832, 7841, 2]
// Exports: prefetchConjurePreviewFrame

// Module 7826 (prefetchConjurePreviewFrame)
import FramesConstants from "FramesConstants" /* 5435 */;
import conjurePreviewSurface2 from "conjurePreviewSurface" /* 7830 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 7831 */;
import frameLaunchSteps from "frameLaunchSteps" /* 7832 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 7841 */;
import ConjurePagesStore from "ConjurePagesStore" /* 7813 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7819 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import size from "module_2" /* 2 */;

const isLaunched = FramesConstants.isLaunched;
let result = size.fileFinishedImporting("modules/conjure/preview/prefetchConjurePreviewFrame.tsx");

export function prefetchConjurePreviewFrame(projectId, arg1) {
  let appChannel;
  let frameSurface;
  let view;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.known;
  if (flag === undefined) {
    flag = false;
  }
  const project = ConjureProjectStore.getProject(projectId);
  let prop;
  const obj2 = ConjureProjectStore;
  if (project != null) {
    prop = project.preview_application_id;
  }
  if (null != prop) {
    const obj5 = conjurePreviewSurface2;
    if (!isLaunched(obj5.getConjureBuilderPreviewFrame(prop))) {
      let integrationStatus = obj2.getIntegrationStatus(projectId);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(projectId);
      }
      if (flag) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(projectId);
        let items;
        if (publishStatus != null) {
          const views = publishStatus.views;
          if (views != null) {
            items = views.views;
          }
        }
        if (items == null) {
          items = [];
        }
        const resolvePreviewFrameTarget = conjurePreviewFrameSurfaces.resolvePreviewFrameTarget;
        const tmp26Result = conjurePreviewFrameSurfaces;
        const previewSelection = ConjurePagesStore.getProjectView(projectId).previewSelection;
        let prop1;
        const builderPreviewFrameSurfaceOptions = conjurePreviewFrameSurfaces.builderPreviewFrameSurfaceOptions;
        conjurePreviewFrameSurfaces;
        if (project != null) {
          prop1 = project.preview_supported_surfaces;
        }
        const result = builderPreviewFrameSurfaceOptions(prop1, items);
        let previewAppChannels;
        if (publishStatus != null) {
          previewAppChannels = publishStatus.previewAppChannels;
        }
        if (previewAppChannels == null) {
          let preview_app_channels;
          if (integrationStatus != null) {
            preview_app_channels = integrationStatus.preview_app_channels;
          }
          previewAppChannels = preview_app_channels;
        }
        if (previewAppChannels == null) {
          previewAppChannels = [];
        }
        const previewFrameTarget = resolvePreviewFrameTarget(previewSelection, result, previewAppChannels, items);
        ({ view, frameSurface, appChannel } = previewFrameTarget);
        const getConjurePreviewSurface = conjurePreviewSurface2.getConjurePreviewSurface;
        conjurePreviewSurface2;
        let id;
        const tmp26Result7 = conjurePreviewSurface2;
        const conjurePreviewGuildId = tmp26Result7.getConjurePreviewGuildId(project);
        if (view != null) {
          id = view.id;
        }
        if (id == null) {
          id = appChannel;
        }
        const conjurePreviewSurface = getConjurePreviewSurface(conjurePreviewGuildId, frameSurface, id);
        const tmp26Result8 = frameLaunchSteps;
        tmp26Result8.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.CONJURE_PREVIEW_PREFETCH, prop, conjurePreviewSurface);
      } else {
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
      }
    }
  }
}
