// Module ID: 9159
// Function ID: 9160
// Name: RestoreFirstUnreadRecoveryExperiment
// Dependencies: [1454, 2]
// Exports: isRestoreFirstUnreadRecoveryEnabled

// Module 9159 (RestoreFirstUnreadRecoveryExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-10-restore-first-unread-recovery", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/messages/experiments/RestoreFirstUnreadRecoveryExperiment.tsx");

export function isRestoreFirstUnreadRecoveryEnabled() {
  return config.getConfig({ location: "MessageManager.restoreFirstUnread" }).enabled;
}
