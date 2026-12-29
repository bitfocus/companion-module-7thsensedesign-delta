# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Options can contain variables.
- Timelines can be chosen by name.
- Hostnames can be used as the address, and new connections start with port 23.
- The connection log shows when Delta doesn't recognise a command.

### Changed

- Moved to the current Companion module API.

### Fixed

- An empty timeline now means the default timeline, instead of sending an invalid one.
- Start recording no longer sends an invalid timeline.

## [1.0.3]

- Last release for Companion 2.
