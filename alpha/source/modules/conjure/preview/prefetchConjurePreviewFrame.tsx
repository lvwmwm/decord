// Module ID: 8004
// Function ID: 8005
// Name: prefetchConjurePreviewFrame
// Dependencies: [7988, 7996, 5552, 8005, 8008, 5580, 8009, 8010, 8011, 8014, 8027, 2]
// Exports: prefetchConjurePreviewFrame

// Module 8004 (prefetchConjurePreviewFrame)
import FramesConstants from "FramesConstants" /* 5580 */;
import conjurePreviewSurface2 from "conjurePreviewSurface" /* 8009 */;
import conjurePreviewFrameSurfaces from "conjurePreviewFrameSurfaces" /* 8010 */;
import conjurePreviewTargets from "conjurePreviewTargets" /* 8011 */;
import frameLaunchSteps from "frameLaunchSteps" /* 8014 */;
import FrameLaunchTimingTypes from "FrameLaunchTimingTypes" /* 8027 */;
import ConjurePagesStore from "ConjurePagesStore" /* 7988 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7996 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8005 */;
import ConjurePreviewSurfaceOrderStore from "ConjurePreviewSurfaceOrderStore" /* 8008 */;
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
    const obj7 = conjurePreviewSurface2;
    if (!isLaunched(obj7.getConjureBuilderPreviewFrame(prop))) {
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
        const orderPreviewTargets = conjurePreviewTargets.orderPreviewTargets;
        conjurePreviewTargets;
        const tmp34Result9 = conjurePreviewTargets;
        const previewTargetsResult = tmp34Result9.previewTargets(["frame"], result, previewAppChannels, items);
        const orderPreviewTargetsResult = orderPreviewTargets(previewTargetsResult, ConjurePreviewSurfaceOrderStore.getOrder(projectId));
        const resolvePreviewFrameTarget = conjurePreviewFrameSurfaces.resolvePreviewFrameTarget;
        const tmp34Result10 = conjurePreviewFrameSurfaces;
        const previewSelection = ConjurePagesStore.getProjectView(projectId).previewSelection;
        const tmp34Result11 = conjurePreviewTargets;
        const previewFrameTarget = resolvePreviewFrameTarget(previewSelection, result, previewAppChannels, items, tmp34Result11.firstFramePreviewTarget(orderPreviewTargetsResult));
        ({ view, frameSurface, appChannel } = previewFrameTarget);
        const getConjurePreviewSurface = conjurePreviewSurface2.getConjurePreviewSurface;
        conjurePreviewSurface2;
        let id;
        const tmp34Result13 = conjurePreviewSurface2;
        const conjurePreviewGuildId = tmp34Result13.getConjurePreviewGuildId(project);
        if (view != null) {
          id = view.id;
        }
        if (id == null) {
          id = appChannel;
        }
        const conjurePreviewSurface = getConjurePreviewSurface(conjurePreviewGuildId, frameSurface, id);
        const tmp34Result14 = frameLaunchSteps;
        tmp34Result14.prefetchFrameLaunch(FrameLaunchTimingTypes.LaunchTrigger.CONJURE_PREVIEW_PREFETCH, prop, conjurePreviewSurface);
      } else {
        let preview_ready;
        if (integrationStatus != null) {
          preview_ready = integrationStatus.preview_ready;
        }
      }
    }
  }
}
