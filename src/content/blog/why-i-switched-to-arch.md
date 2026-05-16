---
title: "Why I switched from Ubuntu to Arch — and stayed"
description: "It wasn't about the AUR. It wasn't about ricing. It was about finally understanding what was on my own machine."
pubDate: 2026-05-12
tags: ["linux", "arch", "tools"]
draft: false
---

For about a year, my laptop ran Ubuntu and I had no idea what was on it.

That sounds dramatic, but it's literally true. I could use the machine — browser, editor, terminal, the usual — but if you'd asked me what was running in the background, or why my login screen looked the way it did, or what actually happened between pressing the power button and seeing my desktop, I would have shrugged. The computer was a box that did things. I was a passenger.

## The thing nobody tells you about Ubuntu

Ubuntu is genuinely good software. It's not the villain of this story. It's designed to make decisions *for* you so you don't have to think about them, and for most people that's exactly right.

But "don't think about it" and "I want to understand systems" are pulling in opposite directions. Every default Ubuntu picked for me was one decision I never learned to make myself.

## What Arch actually forced me to learn

Installing Arch the first time took me an entire evening, and I broke it twice. Here is the honest list of things I did not understand before that evening and did understand after:

- What a bootloader is, and that it is a separate piece of software from the kernel
- That my disk needed to be partitioned, formatted, *and* mounted, and that those are three different things
- What the kernel actually is, as a file, sitting in a directory
- How the network comes up — that something has to actually start the service

None of that is advanced. It's the foundation. Ubuntu had just been doing all of it silently.

## The part where I tell you it's worth it

I'm not going to tell you Arch made me a better programmer overnight. That would be a lie, and this blog doesn't do that.

What it did was smaller and more durable: it removed the magic. My computer stopped being a box that does things and became a stack of components I could name. When something breaks now, I don't reinstall — I read the journal, I find the service that failed, I fix that one thing.

That shift, from *passenger* to *someone who can read the map*, is the whole reason I stayed.

> If you use Linux and you've never installed Arch once, do it once. Not forever, necessarily. Just once. Break it. Then you'll know what your computer is.
