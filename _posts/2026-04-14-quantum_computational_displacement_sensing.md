---
layout: post
section: research
title: "Quantum computational displacement sensing"
figure: /media/qcds_gif.gif
summary: "**S.P.**, Saeed A. Khan, Xingrui Song, Mathieu Ouellet, Ryotatsu Yanagimoto, Saswata Roy, Alen Senanian, Logan G. Wright, Valla Fatemi, Peter L. McMahon
[arXiv](https://arxiv.org/abs/2604.13177) / [twitter](https://x.com/SridharPrabhu98/status/2045570264755319149?a=4A8U0228WPJwuTDOSao&s=20)"
featured: true
---

tl;dr: We demonstrate how a single qubit can classify quantum signals directly in the quantum domain.

Suppose you wanted to know which "kind" (or class) of weak signal your quantum sensor sensed, how would you do it? Eg. maybe you want to know whether the signal strength crossed a certain threshold. Conventionally, this would involve measuring the signal as accurately as possible and then performing data analysis on a (classical) computer to predict the class.

This wouldn't do so well when the signal is weak, due to the unavoidable noise introduced by sensors (Heisenberg's uncertainty principle sets an upper limit on how accurately you can estimate the signal per shot).

Well, if you really only wanted to know the class, you don't have to estimate the signal first. This is what we experimentally demonstrated, showing that a single qubit is all you need (for binary classification).

We introduce a quantum computational displacement sensing protocol which "predicts" the class in the quantum domain, mapping it onto the state of the qubit. All you then need to do is to measure the qubit.

Even with all the measurement imperfections, we showed how this approach can be more accurate than the conventional approach which relies on estimating the signal first!
