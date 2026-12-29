import { DEFAULT_PORT } from './config.js'

const WITH_TIMELINE = ['play', 'cue', 'stop', 'rewind', 'advance', 'stepback', 'gotomarker', 'gotoframe']
const SWITCHES = { smpte: 'smpteId', graph: 'alt', stats: 'alt', audioVu: 'alt', channelid: 'alt' }
const NUMBERS = { advance: 'frames', stepback: 'frames', gotoframe: 'frame', rate: 'fps' }

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text, and some options were not saved until they were changed
	(_context, { config, actions }) => {
		const result = { updatedConfig: null, updatedActions: [], updatedFeedbacks: [] }
		if (config && typeof config.port !== 'number') {
			config.port = Number(config.port) || DEFAULT_PORT
			result.updatedConfig = config
		}
		for (const action of actions) {
			const { actionId: id, options } = action
			const before = JSON.stringify(options)
			const fill = (key, value) => (options[key] ??= { isExpression: false, value })
			if (WITH_TIMELINE.includes(id)) fill('tl', '')
			if (id === 'gotomarker' || id === 'gotoframe') fill('play', '')
			if (SWITCHES[id]) fill(SWITCHES[id], 'off')
			const number = options[NUMBERS[id]]
			if (number && !number.isExpression && /^\s*\d+(\.\d+)?\s*$/.test(number.value))
				number.value = Number(number.value)
			if (JSON.stringify(options) !== before) result.updatedActions.push(action)
		}
		return result
	},
]
