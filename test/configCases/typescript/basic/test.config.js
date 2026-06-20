"use strict";

const fs = require("fs");
const path = require("path");

module.exports = {
	/**
	 * @param {import("../../../../").Configuration} options options
	 * @returns {void}
	 */
	afterExecute(options) {
		if (!options.cache || options.cache === true) return;
		if (options.cache.type !== "filesystem") return;

		const manifestPath = path.join(options.cache.cacheLocation, "index.json");
		const manifest = fs.readFileSync(manifestPath, "utf8");

		expect(manifest).not.toContain("type UserRole = 0 | 1 | 2;");
	}
};
