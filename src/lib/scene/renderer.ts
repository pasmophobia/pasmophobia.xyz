import { WebGLRenderer } from 'three';

const framesPerSecond = 24;

export function limitFrameRate(callback: XRFrameRequestCallback): XRFrameRequestCallback {
	let start: number | undefined;
	let lastFrame = -1;
	return (time, frame) => {
		start ??= time;
		// Keep deadlines anchored to the first frame. Allow for sub-ms timestamp rounding.
		const index = Math.floor(((time - start + 0.5) * framesPerSecond) / 1000);
		if (index === lastFrame) return;
		lastFrame = index;
		callback(time, frame);
	};
}

export function createRenderer(canvas: HTMLCanvasElement) {
	const renderer = new WebGLRenderer({
		canvas,
		alpha: true,
		antialias: true,
		powerPreference: 'high-performance'
	});

	// Throttle Threlte's entire loop, including animation tasks and HTML transforms.
	const setAnimationLoop = renderer.setAnimationLoop.bind(renderer);
	renderer.setAnimationLoop = (callback) => setAnimationLoop(callback && limitFrameRate(callback));

	return renderer;
}
