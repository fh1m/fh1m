<div align="center">

<img src="assets/lab-hero.png" width="400" alt="late night at the workstation" />

<sub><em>the robotics lab, one of the later nights.</em></sub>
<br/>

# fh1m

**Autonomy engineer.** Machines that perceive, reason, and act — built to still operate after everyone who could check on them has gone home.

Dhaka, Bangladesh · [fh1m.me](https://fh1m.me/)

</div>

### On the bench

| Project | My role | Demonstrated result | Validation |
|---|---|---|---|
| [Mongla](https://github.com/fh1m/mongla_ws) | Autonomy-stack maintainer | ROS Humble/Jazzy CI passing; board and Hailo bench evidence linked in the capability map | Bench/software evidence. The current vehicle has never been in water. |
| [Rupsha](https://github.com/fh1m/rupsha_ws) | Author, rover autonomy stack | Simulation and board-contract work; earlier skid/Pixhawk results kept separate | Current Ackermann chassis has no outdoor validation. CI presently needs repair. |
| [Dristy](https://github.com/fh1m/Dristy) | Firmware and host-API co-author | K210/SEN0305 live-board captures and mode-audit records | Hardware-bench evidence; development paused. |
| [Digital Den](https://github.com/fh1m/.dotfiles) | Workstation maintainer | A documented two-host workbench with cross-host validation receipts | Daily-use/host evidence; clean-runner CI presently needs repair. |


<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/snake-light.svg">
  <img src="https://raw.githubusercontent.com/fh1m/fh1m/output/snake-dark.svg" alt="a year of commits, eaten" width="100%">
</picture>
</div>

<br/>

I learned in the wrong order: first the thing that leaves the ground, where a mistake is instant and expensive, then things that drive, then things that swim. Water was the hardest teacher. It never argues and never waits for a patch; it just stops returning what you expected, and you work out alone whether the sensor lied or the world changed.

**Arati went from the bench to the pool.** Arati is a [Compasless](https://github.com/Compasless) project, named for Arati of Satyajit Ray's *Mahanagar* ([why Arati](https://compasless.github.io/arati_ws/why-arati.html)). On 18 December 2026, our independent AUV completed five untethered runs of the video route. My ROS 2 mission runner sent the intent; Rakibul Islam’s SROT board and Hengla firmware held depth and heading. Team Compasless [submitted the film for SAUVC 2027 pre-qualification](https://github.com/Compasless/arati_ws/releases/tag/sauvc-2027-prequal). [Watch the run and read what changed at the pool](https://fh1m.me/notes/arati-water-tests/). The film demonstrates the control path, not vision-guided navigation or qualification.

### Receipts

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/ledger-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/ledger-light.svg">
  <img src="https://raw.githubusercontent.com/fh1m/fh1m/output/ledger-dark.svg" alt="My latest commits across public repositories, rebuilt daily" width="100%">
</picture>

<br/>

<a href="https://github.com/fh1m/fh1m/blob/output/evidence.md" title="Inspect the source evidence">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/evidence-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/fh1m/fh1m/output/evidence-light.svg">
  <img src="https://raw.githubusercontent.com/fh1m/fh1m/output/evidence-dark.svg" alt="A public engineering record from 2023 onward: original repositories, test sources, automation, underwater autonomy, embedded perception, rover, experiments and systems work" width="100%">
</picture>
</a>

<p align="center">&nbsp;</p>


<table>
  <tbody>
    <tr>
      <td><strong>BRACU Duburi</strong></td>
      <td>Former Engineering Team Lead for RoboSub 2026; previously led the vision sub-team. I left BRAC University and Duburi in September 2026. The team placed 8th of 58 in 2025 and 2026; I co-authored both Technical Design Reports.</td>
    </tr>
    <tr>
      <td><strong><a href="https://github.com/Compasless/arati_ws">Arati</a></strong></td>
      <td>Independent ROS 2 autonomy stack. The timed control path has run untethered in water; the dated <a href="https://fh1m.me/notes/arati-water-tests/">pool record</a> separates it from bench, replay and position-control work.</td>
    </tr>
    <tr>
      <td><strong><a href="https://github.com/fh1m/Dristy">Dristy</a></strong></td>
      <td>Open firmware that makes a K210 camera do the seeing, so the robot gets an answer instead of a picture.</td>
    </tr>
    <tr>
      <td><strong><a href="https://github.com/RakibulIslam1/srot-control-board">SROT / Hengla</a></strong></td>
      <td>Contributor to Rakibul Islam's AUV control board and firmware, and its ground station, Bondor.</td>
    </tr>
    <tr>
      <td><strong><a href="https://fh1m.github.io/everything">Everything else</a></strong></td>
      <td>Rockets, rovers, a camera that grades its own interviews, and the lessons each one cost.</td>
    </tr>
  </tbody>
</table>

### a few things I hold as load-bearing

* A system I didn't build, I don't extend blind. I take it apart until I can explain every piece back in my own words.
* A claim without a method attached is a rumor wearing a lab coat.
* Hardware doesn't negotiate. You can argue with a product manager; you cannot argue with a thruster that draws more current than the ESC can source.

> A heartbeat message tells you the wire is fine. It has never once told you the propeller is still attached to the shaft.

<br/>

<sub>
I love uncle shifu & B99 hehe. Reach me at <strong>fh1m.faisal.work@gmail.com</strong>.
</sub>
