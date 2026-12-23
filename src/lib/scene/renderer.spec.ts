import { describe, expect, it } from 'vitest';
import { limitFrameRate } from './renderer';

describe('scene frame rate', () => {
	it.each([60, 90, 120, 144])('maintains 24 fps at %i Hz without drift', (hz) => {
		const frames: number[] = [];
		const tick = limitFrameRate((time) => frames.push(time));
		const frame = {} as XRFrame;
		for (let i = 0; i < hz * 10; i++) {
			tick(Math.round((i * 10000) / hz) / 10, frame);
		}
		expect(frames).toHaveLength(240);
		expect(frames[0]).toBe(0);
		for (const [index, time] of frames.entries()) {
			expect(Math.abs(time - (index * 1000) / 24)).toBeLessThanOrEqual(1000 / hz + 0.5);
		}
	});

	it('skips missed frames after a pause', () => {
		const frames: number[] = [];
		const tick = limitFrameRate((time) => frames.push(time));
		for (const time of [0, 16, 5000, 5017, 5033, 5050]) tick(time, {} as XRFrame);
		expect(frames).toEqual([0, 5000, 5050]);
	});
});
