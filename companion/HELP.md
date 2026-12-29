# 7thSense Delta

Controls 7thSense Delta media servers through their external control commands.

## Setup

Enter the address and external control port of the server.
The port is 23 by default. It is shown in DeltaGUI under **Configure > Preferences > Communications**.

## Actions

| Action                              | What it does                                                         |
| ----------------------------------- | -------------------------------------------------------------------- |
| Play, cue, stop, rewind             | Controls a timeline                                                  |
| Step forward or back                | Moves by a number of frames                                          |
| Move to a marker or frame           | Moves the timeline, and plays from there if you choose so            |
| Start a sequence                    | On this server, or on all servers in the group                       |
| Load or save a show file            | On this server, or on all servers in the group                       |
| Start recording                     | Uses the settings in DeltaGUI                                        |
| Set the framerate                   | In frames per second                                                 |
| SMPTE, graphs, stats, Audio VU, IDs | Switches external timecode or an on-screen display on or off         |
| Set system in Show mode             | Turns off the on-screen displays and shows the output in full screen |

**Timeline** can be a number, a timeline name, `R` for the reserve timeline or `ALL`. Leave it empty for the default timeline.

Put double quotes around marker names, sequence names and filenames with spaces.
In filenames, write each `\` as `\\`, for example `"C:\\Shows\\my show.xml"`.

All options can contain variables.

## Limits

There are no feedbacks. The connection log shows a warning when Delta doesn't recognise a command.
