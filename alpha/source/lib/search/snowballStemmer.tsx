// Module ID: 20039
// Function ID: 20040
// Name: snowballStemmer
// Dependencies: [20040, 2]
// Exports: snowballStem

// Module 20039 (snowballStemmer)
import stem from "stem" /* 20040 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("lib/search/snowballStemmer.tsx");

export function snowballStem(arg0) {
  const obj = stem;
  return obj.stem(arg0);
}
