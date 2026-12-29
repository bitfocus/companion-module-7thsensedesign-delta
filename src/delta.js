import { InstanceStatus, TCPHelper } from '@companion-module/base'

/** Uses Delta's external control protocol: https://portal.7thsense.one/user-guides/resources/ExternalControlHelp.html */
export class Delta {
	#tcp
	#events
	#received = ''

	/**
	 * @param {{ host: string, port: number }} options
	 * @param {{ onStatus: Function, onLog: Function }} events
	 */
	constructor({ host, port }, events) {
		this.#events = events
		if (!host) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address of the Delta server')
			return
		}
		events.onStatus(InstanceStatus.Connecting)
		this.#tcp = new TCPHelper(host, port)
		this.#tcp.on('status_change', (status, message) => events.onStatus(status, message))
		this.#tcp.on('error', (err) => events.onStatus(InstanceStatus.ConnectionFailure, err.message))
		this.#tcp.on('connect', () => (this.#received = ''))
		this.#tcp.on('data', (data) => this.#receive(data.toString()))
	}

	destroy() {
		this.#tcp?.destroy()
	}

	send(command) {
		if (!this.#tcp?.isConnected) {
			this.#events.onLog('warn', `Not connected, so this was not sent: ${command}`)
			return
		}
		this.#tcp.sendAsync(`${command}\r`).catch((err) => this.#events.onLog('warn', `Command failed: ${err.message}`))
	}

	#receive(text) {
		const lines = (this.#received + text).split(/[\r\n]+/)
		this.#received = lines.pop()
		for (const line of lines) {
			if (!line) continue
			this.#events.onLog('debug', `Received: ${line}`)
			if (line.trim() === 'BAD') this.#events.onLog('warn', 'Delta did not recognise a command')
		}
	}
}
