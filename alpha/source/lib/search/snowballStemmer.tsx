// Module ID: 19640
// Function ID: 19641
// Name: snowballStemmer
// Dependencies: [19641, 2]
// Exports: snowballStem

// Module 19640 (snowballStemmer)
import stem from "stem" /* 19641 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
