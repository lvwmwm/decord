// Module ID: 19869
// Function ID: 19870
// Name: snowballStemmer
// Dependencies: [19870, 2]
// Exports: snowballStem

// Module 19869 (snowballStemmer)
import stem from "stem" /* 19870 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
