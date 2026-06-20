"use strict";

const fs = require("fs");
const path = require("path");

/**
 * @param {string} dir directory
 * @returns {string[]} files
 */
const getFiles = (dir) => {
	if (!fs.existsSync(dir)) return [];
	const result = [];
	for (const item of fs.readdirSync(dir)) {
		const file = path.join(dir, item);
		const stat = fs.statSync(file);
		if (stat.isDirectory()) {
			result.push(...getFiles(file));
		} else {
			result.push(file);
		}
	}
	return result;
};

module.exports = {
	/**
	 * @param {import("../../../../").Configuration} options options
	 * @returns {void}
	 */
	afterExecute(options) {
		if (!options.cache || options.cache === true) return;
		if (options.cache.type !== "filesystem") return;

		const cacheLocation = options.cache.cacheLocation;
		const manifestPath = path.join(cacheLocation, "index.json");
		const files = getFiles(cacheLocation);

		expect(fs.existsSync(manifestPath)).toBe(true);
		expect(files.some((file) => /\.pack(?:\.br|\.gz)?$/.test(file))).toBe(
			false
		);

		const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
		expect(manifest.manifestVersion).toBe(1);
		expect(manifest.items.some((item) => item.kind === "assetManifest")).toBe(
			true
		);
	}
};
