// Optional explicit override:
// window.BUILDCONTROL_API_URL = "https://buildcontrol-api.onrender.com";

(function resolveApiBaseUrl() {
	if (window.BUILDCONTROL_API_URL) {
		return;
	}

	const host = window.location.hostname;

	// Local development
	if (host === "localhost" || host === "127.0.0.1") {
		window.BUILDCONTROL_API_URL = "http://localhost:5000";
		return;
	}

	// Render naming convention: buildcontrol-platform -> buildcontrol-api
	if (host === "buildcontrol-platform.onrender.com") {
		window.BUILDCONTROL_API_URL = "https://buildcontrol-api.onrender.com";
		return;
	}

	// Safe fallback
	window.BUILDCONTROL_API_URL = "https://buildcontrol-api.onrender.com";
})();
