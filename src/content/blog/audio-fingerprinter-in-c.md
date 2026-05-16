---
title: "Writing an audio fingerprinter in C, badly, on purpose"
description: "Building Shazam from scratch. Where I got stuck, what I wish someone had told me about FFTs, and why slow is the point."
pubDate: 2026-04-28
tags: ["c", "dsp", "projects"]
draft: false
---

There is a fast way to build an audio fingerprinter and a slow way. I picked the slow way deliberately, and I want to explain why, because "do it the slow way on purpose" sounds like a thing people say to feel virtuous.

It isn't that. It's a specific bet about how learning works.

## The fast way

The fast way looks like this: install a DSP library, call its FFT function, hash the output, store it, done. You'd have a working Shazam clone in an afternoon. It would even be *good* — the library author knows far more about fast Fourier transforms than I do.

And I would have learned nothing. I'd have a folder called `audio-fingerprinter` and a skill called "I can call a function."

## What the FFT actually is

Here's the thing I wish someone had told me before I started: the Fourier transform is not a magic black box. It's a question you ask a chunk of sound. The question is *"which frequencies are in here, and how much of each?"*

A song is just air pressure changing over time — a wave. Your microphone records that wave as a long list of numbers. The FFT takes that list and hands you back a *different* list: instead of "pressure at each moment," it's "loudness at each frequency." Same information, rotated ninety degrees so you can see it differently.

Once that clicked — that the FFT is a *change of perspective*, not a calculation I needed to fear — the whole project stopped being intimidating.

## Where I got stuck

I'll be honest about the wall I hit, because blog posts that pretend everything was smooth are useless.

I spent two days convinced my FFT was broken. The output was garbage. I rewrote it three times. The bug, when I finally found it, was not in the FFT at all — I was reading my audio file's samples in the wrong byte order. The math was perfect. The *input* was nonsense.

The lesson there is older than DSP: **when the clever part is failing, check the boring part first.**

## Why slow is the point

I'm still building this. It's not finished and the code is not pretty. But I can now explain, to you, what every stage does and why. That's the deliverable. The working binary is almost a side effect.

Importing a library gives you a *result*. Writing it badly, by hand, gives you an *intuition*. For a student, the intuition is worth more — I can buy results later.
