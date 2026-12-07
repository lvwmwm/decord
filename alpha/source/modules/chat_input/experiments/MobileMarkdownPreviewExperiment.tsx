// Module ID: 13133
// Function ID: 13134
// Name: MobileMarkdownPreviewExperiment
// Dependencies: [1454, 2]
// Exports: useIsMobileMarkdownPreviewEnabled

// Module 13133 (MobileMarkdownPreviewExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-mobile-markdown-preview", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useIsMobileMarkdownPreviewEnabled(ChatInputNativeComponent) {
  const obj = { location: ChatInputNativeComponent };
  return closure_0.useConfig(obj).enabled;
}
