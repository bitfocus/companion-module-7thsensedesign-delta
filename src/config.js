export const DEFAULT_PORT = 23

export function getConfigFields() {
	return [
		{
			type: 'textinput',
			id: 'host',
			label: 'Address of the Delta server',
			width: 8,
			default: '',
			minLength: 1,
		},
		{
			type: 'number',
			id: 'port',
			label: 'Port',
			description: "Delta's external control (Telnet) port",
			width: 4,
			default: DEFAULT_PORT,
			min: 1,
			max: 65535,
		},
	]
}
