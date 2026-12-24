# webOS Quick Menu

> [!NOTE]
> **This is a fork** of [Luciano-Gert/webos-quick-menu](https://github.com/Luciano-Gert/webos-quick-menu), which made the menu. This part is about what the fork adds. Everything below the line is the original's own page, and its install links install the original.

## What this fork adds

More looks for the menu, your Philips Hue lights in it, less waiting, and names and logos that fit your devices. The original Black look stays the default, and nothing of the original is taken away. All of it is on the branch [`glass-theme`](https://github.com/picu555/webos-quick-menu-fork/tree/glass-theme).

**[New looks](#new-looks) · [A look for each input](#a-look-for-each-input) · [New settings](#new-settings) · [Lights](#lights) · [Faster](#faster-in-every-look) · [Names and logos](#names-and-logos) · [From the original](#from-version-130-of-the-original) · [Install](#install-the-fork)**

### New looks

**Glass** is a second theme next to Black, inspired by the Apple TV menu, with six styles. The video stays live behind the see-through ones.

![The six glass styles: Clear, Smoke, Floating, Fade, Light and Side panel](docs/glass/glass-styles.jpg)

| Style | What it is |
|---|---|
| **Clear** | One see-through panel |
| **Smoke** | Dark at the edge of the screen, clearer to the middle |
| **Floating** | No panel, only its pieces |
| **Fade** | No edge: it fades into the picture |
| **Light** | White glass with dark writing |
| **Side panel** | Solid and round, along a whole side of the screen, with the date |

**Menu color** goes over any of them: silver, blue, green, red or purple.

### A look for each input

*Look for each input* has three choices:

- **Same for all:** one look, whatever is on
- **Match my input:** the menu takes the color of the device that is on by itself. Silver for an Apple TV or a Mac, blue for a PlayStation, purple for a PC, red for a Switch
- **I choose:** every input can have its own theme, style, color, transparency and position. For example a blue side panel for the PlayStation and Black for the PC. The **home screen** can have its own as well, LG's or Glasshouse's, and so can any app: open it, then the menu, and it is in the list

![Match my input in Fade and in Side panel, on an Apple TV, a PlayStation, a PC and a Switch](docs/glass/match-my-input.jpg)

### New settings

They are in the gear, under *Theme*. Only what does something for the chosen look is shown, and the line at the bottom says what is happening.

| Setting | Black | Clear, Smoke, Floating, Fade, Light | Side panel |
|---|:---:|:---:|:---:|
| **Menu position**, left or right | ✓ | ✓ | ✓ |
| **Same for all** and **I choose** | ✓ | ✓ | ✓ |
| **Match my input** | | ✓ | ✓ |
| **Menu color** (Match my input picks it for you) | | ✓ | ✓ |
| **Transparency** | | ✓ | |

![The Theme settings with Match my input, and with a look chosen for the PlayStation 5](docs/glass/look-per-input.jpg)

![Picture settings in Side panel, and the gaming view in Clear](docs/glass/settings-and-gaming.jpg)

### Lights

Your Philips Hue rooms, in the menu. *Lights* in the quick menu says how many are on, and one press opens them.

![The page with the rooms, and all colors for one of them](docs/glass/lights.jpg)

- **One card for each room:** its switch, its brightness and its colors together. OK turns it on or off, left and right make it darker or brighter. With the pointer, click the switch, the slider or a color
- **Every color:** the last dot opens a field with all of them, a bar for the whites and one for the brightness. The light follows while you move. Lamps that can only be dimmed get no colors
- **Hue Sync:** if its app is on the TV, or something is syncing, a card says whether it is on. One press stops it, and its lights go off. When it is off, one press opens the Hue Sync app, because that app is the only one that can start it or change its settings. The rooms it is using say so. Without Hue Sync there is no such card
- **No power:** a room the bridge cannot reach says so, for example when its wall switch is off. The menu asks every few seconds, but the bridge itself can take longer to notice. OK on such a room tries it again
- **Set up once:** turn on *Hue lights* in the gear, under *Menu*, open *Lights*, choose *Connect your Hue Bridge* and press the round button on the bridge. *Disconnect the Hue Bridge* is a button at the bottom of the page, and asks first
- **Made for** the white square Hue Bridge and the Bridge Pro. The TV talks to the bridge directly at home; only finding it may ask Hue's own list of bridges. The key stays on the TV, readable by root alone. Not on [older TVs](#older-tvs)

### Faster, in every look

- **When a film starts or ends,** the brightness, the picture mode and the line at the bottom (resolution, Hz, HDR, sound) used to follow almost two seconds later. Now they are right when the menu opens, or within about a quarter of a second the first time (measured on the simulated TV)
- **OLED brightness** no longer shows the old value first and then jumps

### Names and logos

- **Names from Glasshouse:** if you use [Glasshouse](https://github.com/rorygallagher2024/glasshouse), the menu shows the input names you typed there and picks the logos that match. A new name is in the menu within about a minute
- **Gaming PC logo:** a ready-made logo for a PC
- **Wi-Fi name:** select the Wi-Fi icon to see which network the TV is on, in Glass

<img src="docs/glass/wifi-name.jpg" width="430" alt="The name of the network under the Wi-Fi icon"> <img src="docs/glass/pc-logo.jpg" width="430" alt="The gaming PC logo">

### From version 1.3.0 of the original

These are the work of [Luciano-Gert](https://github.com/Luciano-Gert/webos-quick-menu), fitted to every look here:

- **Sleep timer:** it really turns the TV off now, and the time left counts down at the top of the menu
- **Glasshouse 0.19 and newer** work, and a Glasshouse update is noticed right after installing, without a restart of the TV
- **The menu's own settings** are saved at once, also if the TV is turned off with the menu open
- **TV info in the quick menu:** the webOS version, root status and IP address in one line. Off unless you turn it on, in the gear under *Menu*
- **The gear** opens on the icons of the pages, so every page is a press or two away

His own themes, such as Liquid Glass, are not in this fork.

### Tested

With the project's simulated TV, and on one real TV, an LG C6 with webOS 26. Menu position, Menu color, the look for each input and Lights have only been tested with the simulated TV so far, and Lights with a simulated bridge. Connecting a white Hue Bridge, reading its rooms and stopping Hue Sync work on the real TV.

### Install the fork

**To install it** on a rooted TV with webOS 26, [connect over SSH](#connect-over-ssh) and paste this. Then open the gear, *Theme*, and choose *Glass*.

```sh
cd /tmp && curl -L https://github.com/picu555/webos-quick-menu-fork/archive/refs/heads/glass-theme.tar.gz | tar xz
cd webos-quick-menu-fork-glass-theme && sh install.sh
```

`sh install.sh` alone installs only the menu. If you use the other parts as well, name them as described [below](#webos-26-with-ssh).

Made with help from Claude, an AI assistant. The scenes behind the menu are photos from [Unsplash](https://unsplash.com/license), by Aniket Deole and Ashim D'Silva.

---

A fast, pure black replacement for the quick menu and the settings of rooted LG TVs. It opens with the **Settings button** of your remote, exactly where LG's menu used to.

**Works on webOS 26** (the TV shows it as 11.x). There is also a version for [older TVs](#older-tvs), tested on webOS 4.10. [Will it work on my TV?](#will-it-work-on-my-tv) shows what each one gets.

The pictures and times on this page are from webOS 26, unless they say otherwise.

![The menu on an Apple TV, the full panel, a change to a PlayStation 5 with its gaming view, and Glasshouse Home](docs/tour.gif)

One take on the real TV, at real speed. It was only retouched to hide personal details and LG's HDR notice on the home, to lighten the PlayStation's HDR picture, and to put back the logo between the inputs, which the TV's recorder sees as black.

**[Why](#why) · [What it does](#what-it-does) · [Will it work on my TV?](#will-it-work-on-my-tv) · [Install](#install) · [Older TVs](#older-tvs) · [Using it](#using-it) · [Your own logos](#your-own-logos) · [Update or remove](#update-or-remove) · [Report a bug](#report-a-bug) · [Extras](#extras) · [Speed](#speed)**

## Why

- **LG's quick menu is slow.** It takes about 1.6 seconds. This one stays loaded and is there in about 0.3. See [Speed](#speed).
- **It opens complete.** Nothing loads piece by piece, also right after changing inputs.
- **Everything on one page.** Inputs, brightness, picture mode, sound and sleep timer: change them right there, without going through submenus.
- **You see everything.** Resolution, refresh rate, HDR format, Dolby, VRR and low latency are always at the bottom of the menu, on webOS 26.
- **Better design.** One consistent look, made to be read from the couch.
- **Black, made for OLED.** The background is real black: those pixels are off. Or see-through, with the [Glass theme](#themes).

### I already have Glasshouse. Why would I need this?

[Glasshouse](https://github.com/rorygallagher2024/glasshouse) is great, and this is made to live next to it. But its page is something you open on your phone or computer. This menu is for the moment you are on the couch, in a film or a game, with the remote in your hand: one button, change it, gone, and the picture never leaves the screen.

## What it does

| Quick menu | Gaming view | Full panel |
|---|---|---|
| ![Opening the quick menu](docs/menu.gif) | ![Opening the gaming view](docs/gaming.gif) | ![Going through the full panel](docs/panel.gif) |

### Quick menu

Inputs with their logos, OLED brightness, picture mode, sound, screen off and sleep timer, plus up to three settings [you choose](#add-your-own-settings). It remembers each input and opens with the right view at once. A dot on an input means that its device is on and sending a picture.

![The quick menu on an Apple TV, and the gaming view on a PlayStation 5 and a Switch 2](docs/quick-menu.png)

### Gaming view

On webOS 26 it appears by itself when the TV is in a game mode: real FPS and Hz with VRR, tone mapping, dark areas, brightness, game genre, input delay and FPS counter.

### Full panel

One click away, at the gear. It opens on the icons of its pages: up and down change the page, right or OK goes into it. The pages are picture, sound, network, gaming, tone and color, motion, calibration, TV, the menu itself and info. Most settings have a line below that says what they do. LG's own settings are still there for updates, accounts and channels, under *Info > Open LG settings*.

![The full panel: picture, gaming and calibration](docs/full-panel.png)

- **Picture settings belong to the input you are watching.** Its name and format are at the top right. *Calibration > Copy to all inputs* gives the others the same ones.
- **A greyed out setting** does not apply right now, for example tone mapping without HDR.

### Themes

On the full panel's *Theme* page. **Black** is the default. **Glass** is a see-through panel out of the top left corner, with colored icons, and the name of your network when you select the Wi-Fi icon.

- **Transparency:** from solid gray to almost clear.
- **Glass style:** Clear, Smoke, Floating (no panel, only its pieces), Fade (no edge) or Light. All of them show the video itself, so nothing lags.

![The five glass styles: Clear, Smoke, Floating, Fade and Light](docs/glass/glass-styles.jpg)

![The Theme page in Fade, the picture page in Floating, and the gaming view in Clear](docs/glass/settings-and-gaming.jpg)

The scenes behind the menu are photos from [Unsplash](https://unsplash.com/license), by Aniket Deole and Ashim D'Silva.

### Network, without leaving the picture

LG's network settings are a separate app: it covers the whole screen, and what you were watching is gone. Here the network is one more page of the menu, beside the picture.

<img src="docs/network.png" width="364" alt="The network page, with example networks">

- Turn Wi-Fi on and off, see the networks around you with their signal, and connect, with the password typed right there. Hidden networks too.
- **Choose the band:** a network with several bands (2.4, 5 or 6 GHz) has a row for each. The TV treats each band as a network of its own, so it asks for the password once per band.
- Keep the same IP address, change the address, choose the DNS, and let your phone or computer wake the TV. A DNS address of your own stays among the choices when you pick another one.
- The Wi-Fi icon at the top of the quick menu shows the signal, and opens this page.

## Will it work on my TV?

Your TV has to be rooted, with [Homebrew Channel](https://github.com/webosbrew/webos-homebrew-channel). It shows its version in LG's settings, under *Support > TV Information*.

| | webOS 26 (11.x) | Older TVs: webOS 25 and below (10.x and below) |
|---|---|---|
| **How to install** | [with the remote](#webos-26-with-the-remote) or [with SSH](#webos-26-with-ssh) | [with SSH](#older-tvs) |
| **Tested on** | LG C5, webOS 11.2, Glasshouse 0.190 | LG B9, webOS 4.10, firmware 05.50.00 |
| **Settings button** | opens this menu, in the place of LG's | opens this menu, installed next to LG's |
| **Quick menu** | inputs, brightness, picture, sound, screen off, sleep timer | the same |
| **Full panel** | all the pages | all the pages, with the settings your TV has |
| **Your own logos** | yes | yes |
| **Gaming page** | VRR, game genre, input delay, FPS counter and more | game optimization and HDMI Deep Color, for each HDMI input |
| **Real FPS and Hz in games** | yes | no, the TV does not give them |
| **Resolution, HDR and VRR at the bottom** | yes | no |
| **Opening** | stays loaded, see [Speed](#speed) | loads when you open it |
| **[Extras](#extras):** black screens, no banner, Glasshouse Home | yes | no |

Other models and versions are not tested. That Glasshouse runs on your TV does **not** mean this will: it reads settings that differ between models and webOS versions. If you try it, please [send a report](#report-a-bug), also when everything works.

### Is it safe?

- **None of LG's files are changed.** On webOS 26 the menu is laid over LG's while the TV runs. On older TVs it is an app of its own. [Removing it](#update-or-remove) brings LG's menu back.
- **Your TV's settings are read, never reset.**
- **If something does not fit your TV when it starts,** on webOS 26, LG's menu is restored by itself.
- **With the Glasshouse option,** Glasshouse's files get a few marked lines, which removing takes out again. After a Glasshouse update they are put back by themselves.

It is still a rooted TV and you do this at your own risk.

## Install

Your TV has to be rooted, with Homebrew Channel. Pick the way for your TV:

- **webOS 26:** [with the remote](#webos-26-with-the-remote), the easy way, or [with SSH](#webos-26-with-ssh).
- **webOS 25 and below:** [with SSH](#older-tvs).

### webOS 26, with the remote

1. On the TV, open **Homebrew Channel**, go to its settings (the gear) and choose **Add repository**.
2. Type this address: `https://luciano-gert.github.io/webos-quick-menu/tv.json`
3. Go back to the list, open **Quick Menu** and install it. It is at the very top or the very bottom, not in alphabetical order.
4. Open the new **Quick Menu** app and choose:
   - **Install without Glasshouse:** the menu, the black screens and no input banner. Glasshouse is not needed, and not touched if you have it.
   - **Install with Glasshouse:** the same, plus the Glasshouse Home design.
5. Press the Settings button of your remote.

On an older TV this app only tells you to use SSH, and changes nothing.

The app is only the installer: the menu works without it.

- **With Glasshouse** you can uninstall the app right away, so it takes no place on your home. Your logos are on Glasshouse's page.
- **Without Glasshouse** keep it: that is where you change your logos.

### Connect over SSH

SSH lets you type commands on the TV from a computer on the same network. On an older TV you need it to install the menu, on webOS 26 it is optional.

1. In Homebrew Channel's settings (the gear), turn on the **SSH server**, and restart the TV.
2. Find the TV's IP address, in LG's settings under the network connection.
3. On the computer, open Terminal (Mac, Linux) or PowerShell (Windows) and connect, with your TV's address instead of this one:

   ```sh
   ssh root@192.168.1.50
   ```

   If you never set up a key, the password is `alpine`. Nothing shows while you type it.

You can turn the SSH server off again when you are done. The menu does not need it.

### webOS 26, with SSH

[Connect](#connect-over-ssh), then paste this:

```sh
cd /tmp && curl -L https://github.com/Luciano-Gert/webos-quick-menu/archive/refs/heads/main.tar.gz | tar xz
cd webos-quick-menu-main && sh install.sh all
```

| Instead of `all` | |
|---|---|
| nothing | only the menu |
| `no-glasshouse` | everything except the home; Glasshouse is left alone |
| `menu home splash banner` | only the parts you name |

| Part | What it is | Needs |
|---|---|---|
| `menu` | the quick menu and the full panel | |
| `home` | the Glasshouse Home design | Glasshouse |
| `splash` | black screen with a logo when changing inputs | |
| `banner` | hides LG's input banner | the same version of LG's file as the tested TV, otherwise it is skipped |

### Older TVs

For webOS 25 and below. LG's quick menu is part of the system there and not an app, so it cannot be replaced. Here this menu is an app of its own, next to LG's, and the Settings button of your remote opens it instead of LG's menu.

![The quick menu, the picture page and the gaming page on an LG B9 from 2019](docs/older-tvs.png)

1. On the TV, open **Homebrew Channel**, install **LG Input Hook** ([lginputhook](https://github.com/Simon34545/lginputhook)) and open it once. This free app gives the Settings button its new job, and only starts working after it was opened. You do not have to set anything in it.
2. [Connect over SSH](#connect-over-ssh), then paste this:

   ```sh
   cd /tmp && curl -L https://github.com/Luciano-Gert/webos-quick-menu/archive/refs/heads/main.tar.gz | tar xz
   cd webos-quick-menu-main && sh install.sh
   ```

   This can take a minute. It ends with `on`.
3. Press the Settings button of your remote.

| What you see | What to do |
|---|---|
| **The Settings button still opens LG's menu** | open LG Input Hook once, then try again |
| **"The Settings button needs LG Input Hook"** | the menu is installed, but that app is missing: do step 1 |
| **"logos from the TV: none"** | this is normal on some TVs. Dolby and ISF are shown as words instead of logos |
| **"not possible on this TV yet"** | the installer does not know this TV, and changed nothing. Please [send a report](#report-a-bug) |

**How it works:** LG refuses its settings to an app that is not part of the system. So a small service of this project, started every time the TV starts, passes the menu's calls to LG's services: only from the TV itself, and only to the services the menu uses (`webos5/bridge.js`). Its key is in a file of the menu, so it does not protect against a harmful app that is already on your TV.

[theobch](https://github.com/theobch) made this version and tests it on the B9.

## Using it

### The remote

| Button | What it does |
|---|---|
| **Settings** | opens the menu, and closes it from anywhere |
| **Up, down** | move between the rows, and from the last one on to the first. The gear is one press up from the top inputs |
| **Left, right** | change the selected setting. Hold to go through long sliders faster |
| **OK** | turns a switch on or off, or opens the list of all the choices |
| **Hold OK** | adds a setting to the quick menu, or takes it out |
| **Back** | one step back, then closes |

The Magic Remote's pointer works too: click the arrows or any point of a slider, and click outside the menu to close it. Left alone, the menu closes by itself after about two minutes.

### Add your own settings

Put the settings you change most in the quick menu, one press away:

1. Open the full panel with the gear and go to a setting.
2. Hold OK until a dot shows next to its name. It is now in the quick menu.
3. To take it out, hold OK on it again, in the panel or in the quick menu.

There is room for three. A fourth one takes the place of the oldest.

![Contrast with its dot in the full panel, and in the quick menu below two other added settings](docs/add-settings.png)

### Menu options

The panel has a page for the menu itself. Too much white in a dark room? Turn it down: the text, the icons and the selection border all dim together, and the picture is not touched.

![The menu's own page, with the white at 100 and at 50](docs/menu-options.png)

| Option | What it does |
|---|---|
| **Menu brightness** | how bright the white of the menu is, from 30 to 100 |
| **Shrink while adjusting** | leaves only the row you are changing on the screen, so you can see the picture |
| **TV info in the quick menu** | the webOS version, root status and IP address in one line below the signal. Off unless you turn it on |
| **Brightness step** | how far each press moves OLED brightness: 1, 2, 5 or 10 |
| **Language** | the TV's own by default, or English, German or Brazilian Portuguese |

### Recommended setup

Only what makes the menu look and feel right. Picture settings are up to you.

- **Leave the input banner hidden** (webOS 26). LG's banner appears right where the menu opens. It is hidden unless you install only the menu.
- **Quick Start+ on** (webOS 26), so the menu is still loaded when you turn the TV on.
- **Set the white to your room**, under *This menu > Menu brightness*.

## Your own logos

Your devices are recognised by the name the TV gives them. Some are only recognised while they are turned on, and a computer often not at all. You can choose the logo and name of each one yourself, on a page you open on your phone or computer:

| Your TV | How to open the page |
|---|---|
| **webOS 26, with the Glasshouse option** | open Glasshouse's address with `/quick-menu` at the end, for example `http://192.168.1.50:8080/quick-menu`. It uses Glasshouse's password if you have set one |
| **webOS 26, without it** | open the **Quick Menu** app on the TV, choose **Your logos** and point your phone's camera at the code |
| **Older TVs** | [connect over SSH](#connect-over-ssh) and run `sh /var/lib/webos-quick-menu/install.sh page`. It prints the address. This also works on webOS 26 |

Without Glasshouse the page only runs while you need it, and only opens with the number in its address.

Pick a logo or upload one, set the name and the size, and save. The menu shows it the next time you open it. With the Glasshouse option, the home gets the new logo after a few seconds (its names are the ones set in Glasshouse, and the size is only for the menu).

![The page to change names and logos](docs/logo-page.png)

- **Format:** SVG, or PNG with a transparent background. JPG and WebP work, but their background shows as a box.
- **Size:** at least 400 × 120 pixels. SVG is sharp at any size. Larger pictures are reduced in your browser.
- **Shape:** square, up to 3 times as wide as it is high.
- **Colors:** the menu is black, so use the white or colored version of a logo.
- Empty borders are cut off by themselves.

When changing inputs on webOS 26, your own pictures show a black screen without a logo.

**With Glasshouse,** the menu uses the names you typed there for its home, and picks the logo by them. A new name is in the menu after about a minute. A name from this page goes first.

## Update or remove

An update keeps your logos and the menu's settings.

| | webOS 26, with the remote | With SSH, on any TV |
|---|---|---|
| **Update** | install the **Quick Menu** app again, open it and choose **Update** | run the same install command again |
| **Remove** | open the **Quick Menu** app and choose **Remove**. Install it again first if you took it off | `sh /var/lib/webos-quick-menu/install.sh remove` |
| **See how it is doing** | open the **Quick Menu** app | `sh /var/lib/webos-quick-menu/install.sh status` |

Uninstalling the Quick Menu app alone does not remove the menu. If the power goes out during an update on webOS 26, the TV goes back to the version before it, with your logos.

## Report a bug

Reports go to this project's [Issues](https://github.com/Luciano-Gert/webos-quick-menu/issues) on GitHub. You need a GitHub account. The report has the TV's model, the versions and the log of the last installation, and no addresses, serial numbers or network names.

- **With the remote:** open the **Quick Menu** app on the TV, choose **Report a problem** and point your phone's camera at the code. GitHub opens with the report already filled in. Write what went wrong, check the text and send it: nothing is sent before that.
- **With SSH, on any TV:** `sh /var/lib/webos-quick-menu/install.sh report` prints the report. If the installation failed, run `sh install.sh report` in the unpacked project. [Open an issue](https://github.com/Luciano-Gert/webos-quick-menu/issues/new/choose) and paste it.
- **The app does not install or open:** [open an issue](https://github.com/Luciano-Gert/webos-quick-menu/issues/new/choose) by hand, with a photo of the message.

## Extras

These come with the menu on webOS 26, and all of them are optional.

- **Black screens between inputs**, with the device's logo, instead of LG's grey one.
- **No input banner.** LG's "HDMI 1" banner is hidden when you change inputs. After a full restart, the input the TV starts on can still show it until about 30 seconds after you first leave that input.
- **A cleaner Glasshouse Home**, if you use Glasshouse. All the changes are listed below.

### What changes in Glasshouse Home

![Glasshouse Home with this design](docs/home.png)

| | |
|---|---|
| **Inputs** | the logo and name of each device, the same ones as in the menu, lined up in one column. No more "Connected" line |
| **Selection** | only the border moves. No grey boxes |
| **Preview** | the live picture inside an input fades in once it plays, instead of showing a black box first |
| **Apps** | full names instead of "...", closer to their icons |
| **Settings tile** | new, and it opens this menu's full panel instead of LG's settings |
| **Signal and picture mode** | in two lines, so nothing runs under the weather. The "Last watched" block and the weather credit are hidden |

Glasshouse keeps working as before, and `remove` takes all of this out again. The white app icons in the picture are not part of it: you can upload your own in Glasshouse. Leave Glasshouse's *Last watched* option on, because the signal info needs it.

## Speed

### Compared with LG's menu

From the press of the button until everything is on the screen, on an LG C5 with an Apple TV in 4K 60 Hz. 75 openings in all, and "typical" is the middle one:

| Quick menu | This menu | LG's menu |
|---|---|---|
| Openings measured | 26 | 18 |
| Something on the screen, typical | 0.19 s | 0.6 s in half of them, 1.6 s in the others |
| **Complete, typical** | **0.31 s** | 1.64 s |
| Complete, fastest | 0.27 s | 1.58 s |
| Complete, slowest | 0.37 s | 1.74 s |

| From the quick menu to the full settings | This menu | LG's menu |
|---|---|---|
| Openings measured | 20 | 11 |
| Something on the screen, typical | 0.05 s | 0.18 s |
| **Complete, typical** | **0.05 s** | 1.71 s |
| Complete, fastest | 0.05 s | 0.61 s |
| Complete, slowest | 0.12 s | 1.80 s |

Both were measured the same way, with `tools/speed.js`: it presses the button and photographs the screen about 50 times a second until the menu is complete. LG's quick menu was also checked with a single photo per opening, 12 times, in case the photos slow it down: not there yet at 1.2 seconds, partly at 1.4 and complete at 1.6.

<details>
<summary>Every opening, in milliseconds until complete</summary>

Each line is one round, in the order they were measured.

| | This menu | LG's menu |
|---|---|---|
| Quick menu | 363, 319, 283, 303, 287, 327, 340, 364, 296, 309<br>307, 313, 319, 306, 302, 327, 373, 282<br>310, 302, 288, 316, 273, 291, 299, 311 | 1641, 1579, 1697, 1602, 1695, 1722, 1636, 1632, 1740, 1617<br>1613, 1607, 1642, 1603, 1634, 1641, 1635, 1700 |
| Full settings | 115, 75, 50, 50, 51, 51, 56<br>76, 82, 50, 47, 51, 53, 50<br>84, 83, 49, 54, 54, 62 | 783, 1705, 1793, 1798, 1716, 1741, 1702<br>697, 611, 624, 1790 |

The first opening after restarting the TV was measured once, only for this menu, and is not counted above: 367 ms.

</details>

To measure your own TV with webOS 26, close everything on the screen and run this as root, from the unpacked project. Not during a game: the frame rate in the menu keeps changing, and would count as still loading.

```sh
node tools/speed.js 10          # the quick menu, 10 times
node tools/speed.js 10 up ok    # this menu's full panel
sh /var/lib/webos-quick-menu/quick-menu.sh off    # LG's menu is back
node tools/speed.js 10          # LG's quick menu
node tools/speed.js 10 ok       # LG's full settings
sh /var/lib/webos-quick-menu/quick-menu.sh on     # this menu again
```

### By device

This is only the menu's own part: from the moment the TV passes on your button press until the menu starts to show.

| What is playing | Typical | Slowest | Openings measured |
|---|---|---|---|
| Apple TV, 4K 60 Hz | 70 ms | 103 ms | 14 |
| Nintendo Switch 2, 4K 60 Hz, HDR and VRR | 80 ms | 196 ms | 14 |
| PlayStation 5 in a game, 4K 120 Hz, HDR and VRR | 169 ms | 276 ms | 14 |

| Inside the menu | |
|---|---|
| Our own code when opening | under 1 ms |
| Opening the full panel | 24 ms |
| Changing pages in the panel | 14 ms |
| Memory used by the page's code | 9.5 MB |

| Size on the TV | This menu | LG's quick settings |
|---|---|---|
| App | **0.4 MB** | 32.2 MB |
| Files | 26 | 443 |

That is about 80 times smaller. LG's number is its quick settings app on the tested TV, without the separate apps it opens for the full settings and the network. The whole project, with the black screens and the tools, takes 5 MB.

After a longer time closed, the first opening takes a little longer: the TV clears the picture of the menu meanwhile. While closed, the menu asks the TV for nothing.

## Notes

This is an independent, unofficial project, not affiliated with LG or with any of the brands shown. All logos and names belong to their owners and are only used to tell your devices apart. The Dolby and ISF logos are not included: the installer draws them from the font on your own TV. Fonts: Outfit and Manrope, SIL Open Font License 1.1. Code: MIT.
