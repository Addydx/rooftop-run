import assert from 'node:assert/strict';
import { test } from 'node:test';
import { draw } from '../src/city.mjs';

const year = (count) => Array.from({ length: 53 }, (_, i) => Array.from({ length: 7 }, (_, d) => count(i, d)));
const busy = year((i, d) => (i * d) % 9);

test('never writes invalid numbers, whatever the activity', () => {
	for (const weeks of [busy, year(() => 0), year((i) => (i === 52 ? 1 : 0)), year(() => 5000), [[3]]]) {
		for (const theme of ['dark', 'light']) assert.doesNotMatch(draw(theme, weeks, 1), /NaN|undefined|Infinity/);
	}
});

test('an empty year has no coins', () => {
	assert.doesNotMatch(draw('dark', year(() => 0), 0), /#ffd23f/);
	assert.match(draw('dark', busy, 1), /#ffd23f/);
});

test('same data, same drawing', () => assert.equal(draw('dark', busy, 9), draw('dark', busy, 9)));

test('mascot and language', () => {
	assert.match(draw('light', busy, 1234, { mascot: '🐸' }), /🐸.*1,234<\/tspan> contributions in the last year/s);
	assert.match(draw('light', busy, 1, { language: 'es' }), /contribuciones en el último año/);
	assert.throws(() => draw('light', busy, 1, { language: 'xx' }), /Unknown language/);
});

test('the mascot cannot inject markup', () => {
	assert.doesNotMatch(draw('dark', busy, 1, { mascot: '</text><script>' }), /<script>/);
});
