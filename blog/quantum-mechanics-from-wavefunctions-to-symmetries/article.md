# Quantum Mechanics: From Wavefunctions to Symmetries

*A journey from introductory to advanced quantum mechanics*

## 1. Introduction

Quantum mechanics is often introduced through a collection of strange phenomena, from wave–particle duality and tunneling to the probabilistic nature of measurement. These phenomena are fascinating, but I think the real beauty of quantum mechanics lies in the remarkably compact mathematical structure that connects them.

At its heart, quantum mechanics describes pure states by vectors in a complex Hilbert space, observables by operators, and time evolution through the Hamiltonian. Much of what we encounter later on, including spin, symmetry, entanglement, scattering, and relativistic wave equations, grows out of this framework.

I’d like to trace that connection, beginning with the familiar wavefunction. Along the way, we’ll meet a simple question. If the probabilities of all the possible energy outcomes stay the same, how can we tell that a state is evolving?

## 2. Quantum States and Observables

In classical mechanics, the state of a particle moving in one dimension can be specified by its position and momentum, $(x,p)$. Hamilton’s equations determine its subsequent motion.

Quantum mechanics takes a different starting point. We represent a pure state by a normalized vector $|\psi\rangle$ in a complex Hilbert space $\mathcal H$, with

$$
\langle\psi|\psi\rangle=1.
$$

Multiplying the entire vector by a phase $e^{i\alpha}$ leaves the physical state unchanged. A pure state thus corresponds to a ray in Hilbert space.

The familiar position-space wavefunction is one representation of this abstract state. Its value at $x$ is the amplitude

$$
\psi(x)=\langle x|\psi\rangle.
$$

According to the Born rule, the probability of finding a particle in the interval $[a,b]$ is

$$
P(a\leq x\leq b)=\int_a^b|\psi(x)|^2\,dx.
$$

The wavefunction is a probability amplitude. Its squared magnitude gives the position probability density. A global phase drops out of this density, but when two amplitudes add, their *relative* phase determines how they interfere.

Physical observables are represented by self-adjoint operators. For an observable $\hat A$ with a discrete spectrum, we may write its spectral decomposition as

$$
\hat A=\sum_n a_nP_n,
$$

where $P_n$ projects onto the eigenspace associated with the eigenvalue $a_n$. The probability of obtaining $a_n$ in a measurement is

$$
p(a_n)=\langle\psi|P_n|\psi\rangle.
$$

The expectation value is the weighted average $\sum_n a_n p(a_n)$. By the spectral decomposition,

$$
\langle A\rangle=\langle\psi|\hat A|\psi\rangle.
$$

The order in which two operators act can matter. For position and momentum,

$$
[\hat x,\hat p]=i\hbar.
$$

Let $\Delta A$ and $\Delta B$ be the standard deviations in the same state. When both operator products are defined on that state, the Robertson uncertainty relation gives

$$
\Delta A\,\Delta B\geq
\frac12\left|\langle[\hat A,\hat B]\rangle\right|,
$$

which for position and momentum becomes

$$
\Delta x\,\Delta p\geq\frac{\hbar}{2}.
$$

The uncertainty principle constrains the distributions associated with a quantum state. Even with ideal instruments, measuring position on one set of identically prepared systems and momentum on another would give spreads subject to this bound.

## 3. Dynamics: How Quantum States Evolve

A closed quantum system evolves according to the Schrödinger equation

$$
i\hbar\frac{d}{dt}|\psi(t)\rangle
=\hat H|\psi(t)\rangle.
$$

For a time-independent Hamiltonian,

$$
|\psi(t)\rangle=e^{-i\hat Ht/\hbar}|\psi(0)\rangle.
$$

The evolution operator is unitary, so the norm of the state and hence the total probability are preserved.

For a nonrelativistic, spinless particle of mass $m$ in a scalar potential $V(\mathbf r,t)$, write $\psi=\psi(\mathbf r,t)$. The position-space equation becomes

$$
i\hbar\frac{\partial\psi}{\partial t}
=
\left[
-\frac{\hbar^2}{2m}\nabla^2+V(\mathbf r,t)
\right]\psi.
$$

Suppose the time-independent Hamiltonian has a complete orthonormal basis of energy eigenstates $|n\rangle$. If

$$
\hat H|n\rangle=E_n|n\rangle,
$$

then a superposition with initial amplitudes $c_n=\langle n|\psi(0)\rangle$ evolves as

$$
|\psi(t)\rangle
=\sum_n c_ne^{-iE_nt/\hbar}|n\rangle.
$$

Different energy components acquire different phases. Each probability $|c_n|^2$ stays fixed, but the *relative phases* are essential to quantum interference.

Consider a two-level system with orthonormal states $|0\rangle$ and $|1\rangle$ of energies $0$ and $\hbar\omega$, respectively, with $\omega>0$. Take the Hamiltonian

$$
\hat H=\hbar\omega|1\rangle\langle1|,
$$

and prepare the state

$$
|\psi(0)\rangle=\frac{|0\rangle+|1\rangle}{\sqrt2}.
$$

Its evolution is

$$
|\psi(t)\rangle
=\frac{|0\rangle+e^{-i\omega t}|1\rangle}{\sqrt2}.
$$

An energy measurement gives either outcome with probability $1/2$ at all times. The Pauli operator $\sigma_x$ exchanges $|0\rangle$ and $|1\rangle$. Its expectation value oscillates as

$$
\langle\sigma_x\rangle=\cos(\omega t).
$$

At $t=0$ a measurement of $\sigma_x$ gives $+1$ with certainty. Half a period later, at $t=\pi/\omega$, it gives $-1$ with certainty. The state has evolved into one orthogonal to the initial state, though the energy probabilities have never changed.

### Three pictures of quantum dynamics

In the two-level example, we followed the changing state while keeping the measured operator fixed. We could just as well have described the same oscillation through a time-dependent operator.

So far, we have been working in the *Schrödinger picture*, where states evolve with time while operators representing observables remain fixed unless they have explicit time dependence.

Since physical predictions are obtained from expectation values, we can redistribute the time dependence between states and operators without changing the physics.

In the *Heisenberg picture*, the state is fixed at its initial value. For an observable with no explicit time dependence in the Schrödinger picture, the evolution operator $U(t,t_0)$ gives

$$
|\psi_H\rangle=|\psi_S(t_0)\rangle,
$$

$$
\hat A_H(t)
=U^\dagger(t,t_0)\hat A_S U(t,t_0).
$$

With $\hat H_H(t)=U^\dagger(t,t_0)\hat H_S(t)U(t,t_0)$, the Heisenberg equation of motion is

$$
\frac{d\hat A_H}{dt}
=\frac{i}{\hbar}[\hat H_H,\hat A_H].
$$

This equation resembles Hamilton’s equations in classical mechanics, with commutators taking a role analogous to Poisson brackets. For our two-level system, the off-diagonal entries of $\sigma_x$ now acquire opposite phases, $e^{-i\omega t}$ and $e^{i\omega t}$. Their average in the initial superposition gives the same cosine.

More generally, the two pictures agree on observable predictions because

$$
\langle\psi_S(t)|\hat A_S|\psi_S(t)\rangle
=
\langle\psi_H|\hat A_H(t)|\psi_H\rangle.
$$

A third description, the *interaction picture*, becomes particularly useful when the Hamiltonian can be separated into a solvable part and an interaction,

$$
\hat H(t)=\hat H_0+\hat V(t),
$$

with $\hat H_0$ independent of time. Defining

$$
U_0(t,t_0)
=e^{-i\hat H_0(t-t_0)/\hbar},
$$

the interaction-picture state and operator are

$$
|\psi_I(t)\rangle
=U_0^\dagger(t,t_0)|\psi_S(t)\rangle,
$$

$$
\hat A_I(t)
=U_0^\dagger(t,t_0)\hat A_S U_0(t,t_0).
$$

The state then evolves according to

$$
i\hbar\frac{d}{dt}|\psi_I(t)\rangle
=\hat V_I(t)|\psi_I(t)\rangle,
$$

where

$$
\hat V_I(t)
=U_0^\dagger(t,t_0)\hat V(t)U_0(t,t_0).
$$

The free evolution is absorbed into the operators, leaving the interaction to govern the state evolution. This is the natural starting point for time-dependent perturbation theory and the Dyson series.

The three pictures describe the same physics, but each makes different aspects of the dynamics easier to handle.

### A useful example: the harmonic oscillator

The harmonic oscillator is one of the most important exactly solvable systems in quantum mechanics. Its Hamiltonian is

$$
\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2.
$$

Introducing the annihilation and creation operators,

$$
\hat a=
\sqrt{\frac{m\omega}{2\hbar}}\hat x
+\frac{i\hat p}{\sqrt{2m\hbar\omega}},
$$

$$
\hat a^\dagger=
\sqrt{\frac{m\omega}{2\hbar}}\hat x
-\frac{i\hat p}{\sqrt{2m\hbar\omega}},
$$

we obtain

$$
[\hat a,\hat a^\dagger]=1,
\qquad
\hat H=\hbar\omega
\left(\hat a^\dagger\hat a+\frac12\right).
$$

The commutator $[\hat H,\hat a^\dagger]=\hbar\omega\hat a^\dagger$ tells us that $\hat a^\dagger$ raises the energy by $\hbar\omega$. The operator $\hat a$ lowers it by the same amount or annihilates the state. Hence $\hat a|0\rangle=0$ for the lowest-energy state. Starting at $\hbar\omega/2$ and applying $\hat a^\dagger$ repeatedly gives

$$
E_n=\hbar\omega\left(n+\frac12\right),
\quad n=0,1,2,\ldots
$$

We have obtained the spectrum without explicitly solving the Schrödinger differential equation. The commutation relations, together with the structure of the state space, already determine the allowed energies.

We will meet the same ladder construction again for angular momentum, with one important difference. That ladder has a top as well as a bottom.

## 4. Symmetry, Rotations, and Angular Momentum

The Heisenberg equation also gives us a direct link between symmetry and conservation laws.

Consider a continuous symmetry such as rotation about a fixed axis. A strongly continuous one-parameter group of unitary transformations has a self-adjoint generator $\hat G$ and can be written as

$$
U(\theta)=e^{-i\theta\hat G/\hbar}.
$$

If the Hamiltonian is invariant under this transformation, then

$$
[\hat H,\hat G]=0.
$$

For a generator with no explicit time dependence, the Heisenberg equation gives

$$
\frac{d}{dt}\langle G\rangle
=\frac{i}{\hbar}\langle[\hat H,\hat G]\rangle=0.
$$

Thus $\hat G$ represents a conserved quantity. Invariance under translations gives conservation of linear momentum. Invariance under rotations about a fixed axis gives conservation of the component of angular momentum along that axis.

### From angular momentum to the rotation group

Rotations in three-dimensional space form the group $SO(3)$. In quantum mechanics, rotations act on state vectors through unitary operators, and their infinitesimal generators are the components of angular momentum.

For a rotation by an angle $\theta$ about the axis specified by a unit vector $\mathbf n$, we write

$$
U(R)=\exp\left(
-\frac{i\theta}{\hbar}\mathbf n\cdot\hat{\mathbf J}
\right).
$$

The angular momentum operators satisfy

$$
[\hat J_i,\hat J_j]
=i\hbar\epsilon_{ijk}\hat J_k.
$$

Here $\epsilon_{ijk}$ is the Levi-Civita symbol, and we sum over $k$. These relations encode the local structure of the rotation group. In particular, rotations about different axes generally do not commute.

Defining the ladder operators

$$
\hat J_\pm=\hat J_x\pm i\hat J_y,
$$

we find

$$
[\hat J_z,\hat J_\pm]=\pm\hbar\hat J_\pm,
$$

and, with the usual choice of phases for the simultaneous eigenstates of $\hat J^2$ and $\hat J_z$,

$$
\begin{gathered}
\hat J_\pm|j,m\rangle\\
=
\hbar\sqrt{(j\mp m)(j\pm m+1)}
\,|j,m\pm1\rangle.
\end{gathered}
$$

Together with

$$
\hat J^2|j,m\rangle
=\hbar^2j(j+1)|j,m\rangle,
$$

$$
\hat J_z|j,m\rangle=\hbar m|j,m\rangle,
$$

these relations determine the allowed angular momentum quantum numbers. The ladder stops at $m=\pm j$, where the corresponding coefficients vanish. The number of unit steps between the two ends is $2j$, a nonnegative integer. Thus

$$
\begin{gathered}
j=0,\frac12,1,\frac32,\ldots,
\\
m=-j,-j+1,\ldots,j.
\end{gathered}
$$

There is a subtlety here. Although ordinary spatial rotations form $SO(3)$, quantum spinors are naturally described by representations of $SU(2)$, the double cover of $SO(3)$. The two groups have the same Lie algebra but different global structures. Half-integer spins give ordinary representations of $SU(2)$ and projective representations of $SO(3)$.

For a spin-$\frac12$ particle,

$$
\hat{\mathbf S}=\frac{\hbar}{2}\boldsymbol{\sigma},
$$

and a rotation about the $z$-axis is represented by

$$
U_z(\theta)=e^{-i\theta\sigma_z/2}.
$$

Consequently,

$$
U_z(2\pi)=-I,
\qquad
U_z(4\pi)=I.
$$

A spinor changes sign under a full $2\pi$ rotation, even though the corresponding spatial rotation is the identity. The sign alone leaves the state ray unchanged. Rotate the spin in just one arm of an interferometer, however, and this same sign becomes a relative phase of $\pi$ that shifts the fringes.

Spin is intrinsic angular momentum. The picture of a particle physically rotating about its own axis misses the behavior we have just seen. Yet orbital and spin angular momentum obey the same algebra, and their sum gives the total angular momentum,

$$
\hat{\mathbf J}
=\hat{\mathbf L}+\hat{\mathbf S}.
$$

Representation theory allows us to study these structures without beginning with a particular differential equation or coordinate system. Instead, we ask how quantum states transform under symmetry operations and what those transformations permit.

## 5. Composite Systems, Entanglement, and Identical Particles

When we combine two distinguishable systems $A$ and $B$, their joint state space is the tensor product

$$
\mathcal H_{AB}=\mathcal H_A\otimes\mathcal H_B.
$$

Some states can be written as products,

$$
|\psi\rangle_{AB}
=|\psi\rangle_A\otimes|\phi\rangle_B,
$$

but not every state admits such a decomposition.

A familiar example is the Bell state

$$
|\Psi^+\rangle
=\frac{|01\rangle+|10\rangle}{\sqrt2}.
$$

This state is entangled. Although the joint state is pure, the state accessible to either subsystem alone is mixed. Tracing over $B$ gives

$$
\rho_A
=\operatorname{Tr}_B
\left(|\Psi^+\rangle\langle\Psi^+|\right)
=\frac{I}{2}.
$$

This motivates the density operator formalism. For an ensemble of normalized states $|\psi_i\rangle$ with probabilities $p_i\geq0$ and $\sum_i p_i=1$, we have

$$
\rho=\sum_i p_i|\psi_i\rangle\langle\psi_i|,
\quad
\langle A\rangle=\operatorname{Tr}(\rho\hat A).
$$

Compare this Bell state with an equal mixture of $|01\rangle$ and $|10\rangle$. Both give $I/2$ for each subsystem. Both give opposite outcomes when we measure the two qubits in the original basis.

Now measure $\sigma_x$ on both qubits. Since $\sigma_x\otimes\sigma_x$ exchanges the two terms of $|\Psi^+\rangle$, the Bell state has eigenvalue $+1$ and the two outcomes always agree. In the mixture they agree only half the time. The coherence between the two terms shows up in their correlations.

Another important development concerns identical particles. For the familiar cases of bosons and fermions in three spatial dimensions, the total multiparticle wavefunction obeys

$$
\Psi(1,2)=
\begin{cases}
+\Psi(2,1),&\text{bosons},\\
-\Psi(2,1),&\text{fermions}.
\end{cases}
$$

The exchange acts on all single-particle degrees of freedom, including spin. For fermions, antisymmetry implies the Pauli exclusion principle. Two electrons may share a spatial orbital if their spins are opposite. They cannot occupy the same complete one-particle state.

These ideas connect quantum mechanics to atomic structure, condensed matter physics, and quantum statistics. I explore the last connection in [a derivation of the Bose–Einstein and Fermi–Dirac distributions](../bose-einstein-and-fermi-dirac-distributions/#transpositions-and-three-cycles).

## 6. Beyond Exact Solutions

Most interesting quantum systems cannot be solved exactly. Even a small change in the oscillator potential leads us to ask how much of the solution we can keep.

### Perturbation theory

Suppose

$$
\hat H(\lambda)=\hat H_0+\lambda\hat V,
$$

where $\lambda$ is a small parameter and the spectrum of $\hat H_0$ is known.

For an isolated, nondegenerate level with normalized eigenstate $|n^{(0)}\rangle$, write $V_{nn}=\langle n^{(0)}|\hat V|n^{(0)}\rangle$. The energy through first order is

$$
E_n(\lambda)
=
E_n^{(0)}
+\lambda V_{nn}
+O(\lambda^2).
$$

The first-order shift is determined by the expectation value of the perturbation in the unperturbed state. For example, adding $\lambda\hat x^4$ to the oscillator raises its ground-state energy to first order for $\lambda>0$, since $\langle\hat x^4\rangle>0$ even though $\langle\hat x\rangle=0$.

For a degenerate level, we first diagonalize the perturbation within the degenerate subspace. Its eigenvalues there give the first-order corrections. If some coincide, the corresponding degeneracy survives to this order.

Perturbation theory lets us extract this information without first solving for the perturbed wavefunctions.

### Scattering theory

Imagine a beam incident along the positive $z$-axis. A detector far from the target records particles over a small solid angle $d\Omega$.

For elastic scattering by a sufficiently short-range potential, the asymptotic wavefunction of a nonrelativistic particle takes the form

$$
\psi(\mathbf r)\sim
e^{ikz}+f(\theta,\phi)\frac{e^{ikr}}{r}.
$$

The incident plane wave and the outgoing spherical wave have the same wavenumber $k$. Here $f(\theta,\phi)$ is the scattering amplitude. With this normalization, the differential cross section is

$$
\frac{d\sigma}{d\Omega}=|f(\theta,\phi)|^2.
$$

In the first Born approximation, we replace the wavefunction inside the scattering integral by the incident plane wave. When the potential distorts the wave only weakly in the interaction region, this gives

$$
f_{\mathrm B}(\mathbf q)
=-\frac{m}{2\pi\hbar^2}
\int d^3r\,
e^{-i\mathbf q\cdot\mathbf r}V(\mathbf r),
$$

where $\mathbf q=\mathbf k_f-\mathbf k_i$ is the change in wavevector and $\hbar\mathbf q$ is the change in the particle’s momentum.

The scattering amplitude is therefore proportional to the Fourier transform of the potential. At a fixed incident energy, varying the scattering angle changes $|\mathbf q|=2k\sin(\theta/2)$. Large momentum transfers probe shorter length scales.

The angular distribution alone gives us $|f|^2$ and leaves the phase of $f$ undetermined. Once again, the distinction between an amplitude and a probability matters.

## 7. Where Does Quantum Mechanics Lead?

The development from introductory to advanced quantum mechanics involves a shift in perspective.

For the oscillator we asked which energies were allowed. For angular momentum we asked how a state transforms under rotations. Both times a commutator told us how to take one step, and the ends of a ladder told us how far we could go.

At first, we learn to solve the Schrödinger equation for particles in potentials. Later, we recognize that wavefunctions are representations of abstract states, angular momentum reflects rotational symmetry, and the tensor product allows composite systems to be entangled.

The same foundations also lead us toward relativistic quantum mechanics. In the free-particle Dirac equation, $\psi=\psi(\mathbf r,t)$ is a four-component spinor. In Hamiltonian form the equation reads

$$
\begin{gathered}
i\hbar\frac{\partial\psi}{\partial t}
=
\left(
c\boldsymbol{\alpha}\cdot\hat{\mathbf p}
+\beta mc^2
\right)\psi,
\\
\hat{\mathbf p}=-i\hbar\nabla.
\end{gathered}
$$

The matrices $\alpha_i$ and $\beta$ each square to the identity and anticommute in distinct pairs. When we square the free Dirac Hamiltonian, the cross terms therefore cancel, leaving the relativistic energy–momentum relation

$$
E^2=p^2c^2+m^2c^4.
$$

A fully relativistic description of processes involving particle creation and annihilation, however, requires us to go further, toward quantum field theory.

I keep coming back to our two-level system. After half a period all the energy probabilities were unchanged. Yet a single measurement of $\sigma_x$ could distinguish the two states with certainty. The same distinction between global and relative phases returned in the rotation of a spinor and in the correlations of an entangled pair.

For me, a deeper understanding comes from gradually recognizing why the same structures keep appearing in different parts of physics.

---

## Further Reading

The following books and lecture notes cover the topics discussed here in more depth.

1. D. J. Griffiths and D. F. Schroeter, *Introduction to Quantum Mechanics*, 3rd ed., Cambridge University Press (2018).
2. R. Shankar, *Principles of Quantum Mechanics*, 2nd ed., Springer (1994).
3. J. J. Sakurai and J. Napolitano, *Modern Quantum Mechanics*, 3rd ed., Cambridge University Press (2020).
4. MIT OpenCourseWare, [*8.05 Quantum Physics II*](https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/), [*8.06 Quantum Physics III*](https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/), and [*8.321 Quantum Theory I*](https://ocw.mit.edu/courses/8-321-quantum-theory-i-fall-2017/).
