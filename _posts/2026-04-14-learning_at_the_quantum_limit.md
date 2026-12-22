---
layout: post
section: blogs
title: "Learning at the quantum limit"
figure: /media/depth_gif.gif
---

This blog is an extension to [quantum computational displacement sensing]({% post_url 2026-04-14-quantum_computational_displacement_sensing %}) where I described our recent work on realizing a quantum computational sensor with superconducting circuits.

In this work, we showed how a quantum computational sensor can classify weak signals picked up by a sensor, and use a quantum computer directly connected to the quantum sensor to achieve a better performance than how one would normally do it, which is to perform measurements and use classical computers.

We designed our quantum computational sensing protocol such that increasing the circuit depth (labelled as N in the animation) "systematically" increases expressivity. Increasing N allows the protocol to better approximate the function which discriminates the dataset, improving accuracy. If you have trained neural networks, you probably have seen something similar like this before -- increasing the parameters of the network makes it better at learning features of the dataset.

What then does a quantum computational sensor buy you?

To answer this, it's better to first consider how a classical computer achieves this. A key component of machine learning is the "dataset", where each data point is a vector along with a class label. The numbers associated with the vector and the class label are just human-readable representation of what is actually stored in physical memory, which is a series of bits encoded as 0s and 1s.

The neural network, or whatever computing algorithm you code up to predict the class label from the data point, is a series of instruction which tell the computer what data to read from memory and the series of operations to manipulate the 0s and 1s to produce an outcome. At each layer of abstraction in the instruction set, there exists a series of "other-instructions" which need to be carried out (for instance, classical error correcting codes, and memory checks). All these "physical operations" are designed in such a way such that you can get away *without* actually having to understand the *mechanism* of the physical operations themselves. This makes it much more efficient in terms of designing (and testing) instruction sets (or abstractly, algorithms) for various computing tasks -- but it is apparent that this is not at all efficient in terms of physical quantities such as energy, time and sensitivity.

Since the same computation can be carried out physically in multiple ways, it is easier to build intuition by thinking of a different physical system. In this experiment, we were sensing microwave signals which produce (via electromagnetic interaction) a "force" on our sensor. Let's for convenience think of the sensor as a particle. A force applied on the particle changes both its momentum (and hence position over time). So measuring the momentum and position of the particle at some later time tells us information of the force which was applied -- and then we can use that estimate the predict which class (or kind) of force was applied.

What are the fundamental limits in predicting the class? Well, if the force was strong, then even a crude measurement (ie one which has errors) will estimate the momentum and position well enough such that whatever computation is required to predict the class can be done efficiently (one can think of the measurement as a "transducer" which converts the analog momentum and position of the particle into digital data (encoded in 0s and 1s)). Since know it is encoded as data, we can now conveniently use the abstractions of computers and ensure there will be no further errors introduced by the computation itself.

But if the force was weak, we need to fundamentally think of the particle as a quantum mechanical object. Because of Heisenberg's uncertainty principle, there is a fundamental "noise floor" of any measurement which estimates both the position and the momentum. A way to appreciate this fact is that the measurement itself acts a force on the particle. So it's impossible to disentangle the force introduced by the measurement and what was already imparted. This "noise floor" also sets the accuracy obtainable even with arbitrary classical compute, since the measurement's noise in the data is significant.

But if we really only wanted to predict the class, we are not obliged to estimate the momentum and position of the particle at all. In fact, we can now think of a different *kind* of measurement, one which does not measure the momentum and position of the particle, but rather directly predicts the class label. Abstractly, we need a quantum computer, rather than a classical computer, to directly interact with the particle.

As we did with classical computer, we are free to choose different physical realizations of the quantum computer. One can assume another particle, whose interaction with the former particle is tunable. Now the original particle experiences a force, and scatters of our quantum computer particle. We engineered the interaction such that the scattering transfers information of the class label onto the position of the quantum computer particle. For instance, if the particle is drifting to the right, we will predict one class (or vice versa).

This really allows us to fundamentally learn more accurately. Since we only need to measure the position of the latter particle, we can do that with (in essence) no error. This is what we realized (with superconducting circuits as our physical realization) in experiment. We were able to show how this approach surpasses the limits of the "measure first -- classical computer later" approach even when taking into account all the experiment imperfections we encountered.

Looking ahead, I think progress in building larger and better quantum computers opens up possibilities to implement more sophisticated interactions between our two particles (one which sensed the original force, and one which is ultimately measured). Ultimately, quantum computational sensors may reach the ultimate limits on learning.

