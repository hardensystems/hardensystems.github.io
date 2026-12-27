---
title: "Stop AirPlay from Opening Fullscreen on Mac"
date: 2026-11-11
updated: 2026-12-27
author: "Luke Harden"
tags: [tech-tips]
platform: "YouTube"
video_id: "9fi4ZnR_wGQ"
description: "Use your Mac as a wireless viewfinder for iPhone filming by opening incoming AirPlay in a resizable window on macOS Sequoia."
related:
  - gmail-inbox-reset
  - prius-key-fob-battery-replacement
---

Stop walking back and forth to check your iPhone framing. When I film on my iPhone, I want to see the shot without hiking back to the phone between takes. A Mac makes a handy wireless monitor. Apple's built-in options got in the way.

[Watch the TikTok version](https://www.tiktok.com/@hardensystems/video/7706723476538690847)

## The two problems I ran into

I wanted the Mac to show what the iPhone camera was seeing, then let me adjust the phone without unlocking a frozen screen or giving up the whole desktop.

The first problem was iPhone Mirroring. It locks when the camera opens. That kills the workflow, because the camera is the thing I need to adjust.

The second problem was standard AirPlay. It takes over the whole Mac display. The picture is there, but the rest of the Mac disappears behind a fullscreen mirror. If I'm editing, reading notes, or just trying to keep another window open, that's a bad trade.

On macOS Sequoia, I used a Terminal setting to make incoming AirPlay open in its own floating, resizable window. No extra apps, subscriptions, or cables required. The description on the video is about iPhone and Mac screen mirroring on Sequoia. I'm not claiming this for other macOS versions.

## Open AirPlay mirroring in a window

Do this on the Mac that will receive the AirPlay stream.

1. Press **Command–Space**, type **Terminal**, and press **Enter**.
2. Paste the command below and press **Enter**.
3. Type your Mac password if prompted. Terminal keeps the password hidden as you type. Press **Enter**.
4. Reboot your Mac.

```sh
sudo mkdir -p /Library/Preferences/FeatureFlags/Domain && sudo defaults write /Library/Preferences/FeatureFlags/Domain/ControlCenter APReceiverInWindow -dict Enabled -bool true
```

Paste that exact command. Don't retype it from memory if you can copy it. After the restart, incoming AirPlay should open in a window you can move and resize instead of taking over the whole screen.

What to expect: Terminal may ask for your administrator password. You won't see the characters as you type. That's normal. The setting doesn't finish until the Mac restarts.

## Use your Mac as a viewfinder

Once the Mac is back up:

1. On the iPhone, swipe down to open **Control Center**.
2. Tap **Screen Mirroring**.
3. Select your Mac.

The AirPlay picture opens in a window on the Mac. Move it or resize it so it sits where you can see it while you work. Then open the camera on the iPhone.

The useful part for filming is that the iPhone stays unlocked. You can dial in camera settings on the phone while you monitor the framing on the Mac. That's the whole point. The Mac is the viewfinder. The phone stays in your hand for the controls.

I use this so I can check framing without walking back and forth. If the window is in the way, drag it. If it's too small, resize it. The desktop stays available around it.

## Restore fullscreen mirroring

If you want AirPlay to take over the whole screen again, run this command in Terminal on the receiving Mac, then restart it.

```sh
sudo defaults delete /Library/Preferences/FeatureFlags/Domain/ControlCenter APReceiverInWindow
```

Same pattern as the enable step: Terminal, paste, Enter, password if asked, reboot. After that, standard fullscreen AirPlay behavior is back.

## A short filming checklist

1. Confirm the Mac is on macOS Sequoia. That's the version this setting is for.
2. Run the enable command on the receiving Mac.
3. Restart.
4. On the iPhone, open Control Center, tap Screen Mirroring, and pick the Mac.
5. Resize the AirPlay window.
6. Open the iPhone camera and check framing on the Mac.
7. Adjust camera settings on the unlocked iPhone.
8. If you want the old fullscreen behavior later, run the revert command and restart.

## What this does not require

You don't need an extra mirroring app. You don't need a subscription. You don't need a cable from the phone to the Mac. The change is a Terminal feature flag on Sequoia, then Screen Mirroring from the iPhone.

iPhone Mirroring still locks when the camera opens, which is why I didn't use that path for filming. Standard AirPlay still takes the whole screen until this window setting is on. The windowed AirPlay path is the one that let me keep the Mac usable and the iPhone unlocked.

## Short FAQ

**Why not use iPhone Mirroring?**  
It locks when the camera opens. I need the camera open to film.

**Why not use standard AirPlay?**  
It takes over the whole Mac screen. I wanted a window I could move and resize.

**Do I need another app or a cable?**  
No. The video's point is a floating, resizable window with no extra apps, subscriptions, or cables.

**Which Mac version is this for?**  
macOS Sequoia. That's the version named on the video.

**How do I undo it?**  
Run the revert command above and restart the Mac.

If you film on an iPhone and you already have a Mac on the desk, this is the setup I use. Enable the window, restart, mirror the phone, and keep your eyes on the Mac while you fix the shot.
