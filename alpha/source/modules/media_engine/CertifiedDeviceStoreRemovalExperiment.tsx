// Module ID: 5556
// Function ID: 5557
// Name: CertifiedDeviceStoreRemovalExperiment
// Dependencies: [1454, 2]
// Exports: getIsCertifiedDeviceStoreRemovalEnabled

// Module 5556 (CertifiedDeviceStoreRemovalExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-11-certified-device-store-removal", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/media_engine/CertifiedDeviceStoreRemovalExperiment.tsx");

export function getIsCertifiedDeviceStoreRemovalEnabled(CertifiedDeviceStore, autoTrackExposure) {
  const obj = { location: CertifiedDeviceStore };
  const obj2 = { autoTrackExposure };
  return config.getConfig(obj, obj2).enabled;
}
