// Stands in for @tensorflow/tfjs on pages that use no NSMnum.
// agentjs.es.js imports @tensorflow/tfjs at the top but calls it only inside NSMnum and the ML classes, so a page that
// never calls them can map the import here (see the import map in each page) and load nothing. The NSMnum example maps
// it to TensorFlow.js 4.22.0 on cdnjs instead.
export {};
