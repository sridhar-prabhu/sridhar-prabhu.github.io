---
layout: post
section: blogs
title: "Approaching the fundamental limits of learning"
figure: /media/depth_gif.gif
---

This blog is an extension to [quantum computational displacement sensing]({% post_url 2026-04-14-quantum_computational_displacement_sensing %}) where I described our recent work on realizing a quantum computational sensor with superconducting circuits.

In this work, we showed how a quantum computational sensor can classify weak signals which are incident on the signal, by using a quantum computer directly connected to the quantum sensor (rather than how people would normally do it, which is to perform measurements and use classical computers).

We designed our quantum computational sensing protocol to "systematically" increase in its expressitivity as the depth of the circuit (labelled as N) is increased. Increasing N allows the protocol to better approximate the function which discriminates the dataset, improving accuracy. If you have trained neural networks, you have seen something similar like this before -- increasing the parameters of the network makes it better able to learn features of the dataset.



