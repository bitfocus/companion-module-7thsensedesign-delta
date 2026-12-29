const timeline = {
	type: 'textinput',
	id: 'tl',
	label: 'Timeline',
	description:
		'Number or name of the timeline, R for the reserve timeline or ALL. Leave empty for the default timeline.',
	default: '',
	useVariables: true,
}
const text = (id, label, description) => ({
	type: 'textinput',
	id,
	label,
	description,
	default: '',
	useVariables: true,
})
const quoted = 'Put double quotes around a name with spaces'
const file = (id) => text(id, 'Filename', `${quoted}, and write each \\ as \\\\`)
const frames = { type: 'number', id: 'frames', label: 'Number of frames', default: 1, min: 1, max: 100_000_000 }
const play = {
	type: 'dropdown',
	id: 'play',
	label: 'Go to and play',
	default: '',
	choices: [
		{ id: '', label: 'No Play' },
		{ id: 'play', label: 'Play' },
	],
	disableAutoExpression: true,
}
const onOff = (id, label) => ({
	type: 'dropdown',
	id,
	label,
	default: 'off',
	choices: [
		{ id: 'off', label: 'Off' },
		{ id: 'on', label: 'On' },
	],
})

const onTimeline = (tl) => (String(tl).trim() ? `tl=${String(tl).trim()}` : '')

export function getActions(instance) {
	const action = (name, options, getParts) => ({
		name,
		options,
		callback: ({ options }) =>
			instance.device?.send(
				getParts(options)
					.filter((part) => part !== '')
					.join(' '),
			),
	})
	const timelineAction = (name, command) => action(name, [timeline], (o) => [command, onTimeline(o.tl)])
	const switchAction = (name, command, id = 'alt') => action(name, [onOff(id, 'State')], (o) => [command, o[id]])

	return {
		showmode: action('Set system in Show mode', [], () => ['applyshowmode']),
		play: timelineAction('Play the show (no Cueing) [Timeline]', 'play'),
		cue: timelineAction('Cue the show & wait for the play command [Timeline]', 'cue'),
		stop: timelineAction('Stop the show [Timeline]', 'stop'),
		rewind: timelineAction('Rewind the show to frame 0 [Timeline]', 'rewind'),
		record: action('Start recording. Details configured in GUI', [], () => ['record']),
		advance: action('Step forward n frames', [frames, timeline], (o) => ['advance', o.frames, onTimeline(o.tl)]),
		stepback: action('Step back n frames', [frames, timeline], (o) => ['stepback', o.frames, onTimeline(o.tl)]),
		gotomarker: action(
			'Move to a named marker on timeline (optionally play)',
			[text('marker', 'Marker name', quoted), play, timeline],
			(o) => ['gotomarker', o.marker, onTimeline(o.tl), o.play],
		),
		gotoframe: action(
			'Move to the framenumber specified (optionally play)',
			[{ type: 'number', id: 'frame', label: 'Frame number', default: 0, min: 0, max: 100_000_000 }, play, timeline],
			(o) => ['gotoframe', o.frame, onTimeline(o.tl), o.play],
		),
		sequence: action('Start the named sequence', [text('seq', 'Sequence name', quoted)], (o) => ['sequence', o.seq]),
		sequenceAll: action(
			'Start the named sequence on all servers in the group',
			[text('seq', 'Sequence name', quoted)],
			(o) => ['sequenceall', o.seq],
		),
		smpte: switchAction('Enable or disable tracking an external SMPTE timecode', 'smpte', 'smpteId'),
		rate: action(
			'Set the framerate to n frames per second',
			[{ type: 'number', id: 'fps', label: 'Frames per second', default: 30, min: 0.01, max: 1000, step: 0.01 }],
			(o) => ['rate', o.fps],
		),
		load: action('Load a different show file', [file('loadFile')], (o) => ['load', o.loadFile]),
		loadAll: action('Load a different show file on all servers in a group', [file('loadFile')], (o) => [
			'loadAll',
			o.loadFile,
		]),
		save: action('Save a different show file', [file('saveFile')], (o) => ['save', o.saveFile]),
		saveAll: action('Save a different show file on all servers in a group', [file('saveFile')], (o) => [
			'saveAll',
			o.saveFile,
		]),
		graph: switchAction('Enable/disable diagnostic graphs', 'graph'),
		stats: switchAction('Enable/disable diagnostic stats', 'stats'),
		audioVu: switchAction('Enable/disable Audio VU', 'audiovu'),
		channelid: switchAction('Enable/disable channel ID', 'channelid'),
	}
}
