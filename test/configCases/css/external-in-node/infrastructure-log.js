"use strict";

module.exports = (options) => {
	if (options[0].cache && options[0].cache.type === "filesystem") {
		return [
			/Manifest got invalid because of write to/,
			/Manifest got invalid because of write to/
		];
	}

	return [];
};
