// Metro configuration for Expo
// Enables loading of .wasm assets required by expo-sqlite on web

const { getDefaultConfig } = require('expo/metro-config');

module.exports = (() => {
	const config = getDefaultConfig(__dirname);
	const { assetExts } = config.resolver;

	if (!assetExts.includes('wasm')) {
		config.resolver.assetExts = [...assetExts, 'wasm'];
	}

	// Ensure proper module resolution for react-native-worklets
	config.resolver.sourceExts = [...config.resolver.sourceExts, 'mjs', 'cjs'];

	return config;
})();


