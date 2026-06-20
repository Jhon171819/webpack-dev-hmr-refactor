"use strict";

module.exports = [
	// each time returns different OriginalSource in webpack.config.js:108
	// this prevents hit in inmemory cache
	/^Manifest got invalid because of write to: RealContentHashPlugin|analyse|index\.html$/
];
