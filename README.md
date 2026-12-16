# Titan Launcher

The official launcher for the **Green Titan** games. It downloads the right version for your computer (Windows or Mac) and updates your games whenever a new version comes out.

## Download the launcher

Get the newest launcher from the **[Releases page](https://github.com/thejomester31/titan-launcher/releases/tag/launcher-v2.1.1)**:

| Your computer | Download |
|---|---|
| Windows | `Titan-Launcher-Windows.zip` |
| Mac with an M1, M2, M3 or newer chip | `Titan-Launcher-Mac-AppleSilicon.zip` |
| Older Mac with an Intel chip | `Titan-Launcher-Mac-Intel.zip` |

### Windows
1. Unzip the file (right-click, then **Extract All**).
2. Open the **Titan Launcher** folder and double-click **Titan Launcher.exe**.
3. If Windows says *"Windows protected your PC"*, click **More info**, then **Run anyway**. The launcher is not signed by a big company, which is why Windows asks.

### Mac
1. Double-click the zip to unzip it and drag **Titan Launcher** into your **Applications** folder.
2. The first time, **right-click** the app and choose **Open**, then click **Open** again.
3. If the Mac says the app *"is damaged"* or *"can't be opened"*, open **Terminal** and run:
   `xattr -cr "/Applications/Titan Launcher.app"`
   then open it again.

## Games

| Game | Version |
|---|---|
| Green Titan Battlegrounds | Coming January 1, 2027 |
| The Green Titan | 1.0.1 |

Install them from inside the launcher. When a game gets an update, the launcher shows **UPDATE**.

## How updates work

`manifest.json` in this repository lists every game, its newest version, its patch notes and its download links. The launcher reads this file every time it opens, so a new version here shows up in everyone's launcher.
