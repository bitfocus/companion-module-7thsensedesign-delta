import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const value = (v) => ({ isExpression: false, value: v })
const upgrade = (config, actions = []) => UpgradeScripts[0]({ currentConfig: {} }, { config, actions, feedbacks: [] })

test('the port becomes a number', () => {
	assert.equal(upgrade({ port: '2323' }).updatedConfig.port, 2323)
	assert.equal(upgrade({ host: '10.0.0.1' }).updatedConfig.port, 23)
	assert.equal(upgrade({ port: 23 }).updatedConfig, null)
})

test('numbers are converted and missing options are filled in', () => {
	const { updatedActions } = upgrade(null, [
		{ actionId: 'gotoframe', options: { frame: value('120') } },
		{ actionId: 'rate', options: { fps: value('29.97') } },
		{ actionId: 'smpte', options: {} },
		{ actionId: 'play', options: { tl: value('2') } },
		{ actionId: 'record', options: {} },
	])
	assert.deepEqual(updatedActions, [
		{ actionId: 'gotoframe', options: { frame: value(120), tl: value(''), play: value('') } },
		{ actionId: 'rate', options: { fps: value(29.97) } },
		{ actionId: 'smpte', options: { smpteId: value('off') } },
	])
})
