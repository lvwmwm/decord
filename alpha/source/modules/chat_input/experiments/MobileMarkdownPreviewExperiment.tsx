// Module ID: 13705
// Function ID: 13706
// Name: MobileMarkdownPreviewExperiment
// Dependencies: [1456, 2]
// Exports: useMobileMarkdownPreviewConfig

// Module 13705 (MobileMarkdownPreviewExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-12-mobile-markdown-preview", kind: "user", defaultConfig: { stylingEnabled: false, emojiPreviewEnabled: false }, variations: { 0: { stylingEnabled: false, emojiPreviewEnabled: false }, 1: { stylingEnabled: true, emojiPreviewEnabled: true }, 2: { stylingEnabled: true, emojiPreviewEnabled: false } } };
let closure_0 = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/chat_input/experiments/MobileMarkdownPreviewExperiment.tsx");

export function useMobileMarkdownPreviewConfig(ChatInputNativeComponent) {
  const obj = { location: ChatInputNativeComponent };
  return closure_0.useConfig(obj);
}
