"use strict";

module.exports = (options) => {
	if (options.cache && options.cache.type === "filesystem") {
		return [/Manifest got invalid because of write to/];
	}

	return [];
};
