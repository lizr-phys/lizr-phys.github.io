# The Bose–Einstein and Fermi–Dirac Distributions

*A unified derivation using representations of the symmetric group*

*Adapted from my final paper for Thermodynamics and Statistical Physics.*

**Abstract.** Exchange two identical fermions and their wave function picks up a minus sign. Open a textbook to the Fermi–Dirac distribution and there, in the denominator, is a *plus* sign. What became of the minus sign?

I follow it from a pair of particles to a whole ideal gas. The trivial and sign representations of the symmetric group give us the bosonic and fermionic projectors. With these in hand, we can take the partition function apart, permutation by permutation. Only cycles of even length change sign between the two gases. Their contributions explain the difference between the two mean occupations and why it fades in the classical limit.

**Keywords.** Identical particles, exchange symmetry, representations of the symmetric group, Bose–Einstein distribution, Fermi–Dirac distribution.

## 1. Introduction

Write down the ket $|s,s\rangle$ for two particles in the same one-particle state. Now exchange the labels and write it down again. Nothing on the page has changed. For fermions, though, the amplitude of this configuration must have changed sign. The only number equal to its own negative is zero.

There is a small but important distinction here. Two fermions can have the same *energy* if the level is degenerate. They cannot occupy the same *state*. Any number of bosons can. These rules tell us how to count the microstates for a given set of occupations [[1]](#ref-1), [[2]](#ref-2). They follow from the exchange symmetry of the wave function [[3]](#ref-3). I wanted to know how much further that one symmetry could take us.

It helps to put two pages of the same textbook side by side. I use the notation of the sixth edition of Zhicheng Wang’s *Thermodynamics and Statistical Physics* [[4]](#ref-4). Level $l$ has energy $\varepsilon_l$, degeneracy $\omega_l$, and occupation $a_l$. In Section 6.7, Wang fixes the particle number $N$, volume $V$, and energy $E$. Which distribution has the most microstates? Stirling’s approximation and the method of Lagrange multipliers give

$$
\begin{gathered}
a_l^\star=\frac{\omega_l}{\mathrm{e}^{\alpha+\beta\varepsilon_l}-\eta},\\
 \eta=\begin{cases}
       +1,&\text{bosons},\\
       -1,&\text{fermions}.
      \end{cases}
\end{gathered}
\tag{1}
$$

Keep an eye on the star. It denotes the most probable value in the continuous approximation. The constraints $\sum_l a_l^\star=N$ and $\sum_l\varepsilon_l a_l^\star=E$ determine $\alpha$ and $\beta$. This approximation requires $a_l\gg1$ and $\omega_l\gg1$. For fermions it also requires $\omega_l-a_l\gg1$ [[4, pp. 153–154, Eqs. (6.7.5) and (6.7.8)]](#ref-4).

Turn to Section 9.12 and almost the same formula appears again. This time Wang is asking for a *mean* in the grand canonical ensemble. He lists the allowed occupations of each level and weights each by the corresponding number of microstates. The answer has the form of [Eq. (1)](#equation-1), even though Stirling’s approximation never enters the calculation [[4, pp. 243–245]](#ref-4).

I’ll ask the second question, but leave the list of allowed occupations blank. We’ll start with a fixed number of particles, give them labels, and let the symmetric group act on those labels. The first hint of how the answer emerges is already there in the [two-particle trace](#transpositions-and-three-cycles).

## 2. From Exchange Symmetry to the Canonical Partition Function

### The one-particle spectrum

Fix the volume $V$ and the boundary conditions. Consider identical, noninteracting particles in a common external potential. The one-particle Hilbert space $\mathcal H_1$ includes internal degrees of freedom such as spin. Let the one-particle Hamiltonian $\hat h$ be self-adjoint and bounded below. Write its eigenvalue equation in a complete orthonormal basis as $\hat h|s\rangle=\varepsilon_s|s\rangle$.

I’ll use $s$ for one state and $l$ for a whole level. Collect all the states of energy $\varepsilon_l$ in $\mathcal S_l=\{s:\varepsilon_s=\varepsilon_l\}$. Then $|\mathcal S_l|=\omega_l$.

Let $T>0$ be the absolute temperature, $k$ Boltzmann’s constant, and $\beta=1/(kT)$. The one-particle Boltzmann operator $\hat A=\mathrm{e}^{-\beta\hat h}$ has eigenvalues $x_s=\mathrm{e}^{-\beta\varepsilon_s}$. At the temperature of interest, I assume that

$$
\begin{aligned}
Z_1(\beta)&=\operatorname{Tr}_{\mathcal H_1}\hat A=\sum_s x_s\\
  &=\sum_l\omega_l\mathrm{e}^{-\beta\varepsilon_l}<\infty .
\end{aligned}
\tag{2}
$$

This condition ensures that the eigenbasis just used exists and that the canonical partition functions below are finite. [Appendix A](#appendix-a) gives the details.

### Temporarily labeling the particles

To exchange two particles, we need a way to say which two. Give the $N\ge1$ particles temporary labels and form the tensor product $\mathcal K_N=\mathcal H_1^{\otimes N}$. Its product basis satisfies

$$
\begin{gathered}
|\boldsymbol s\rangle=|s_1\rangle\otimes\cdots\otimes|s_N\rangle,\\
 \langle\boldsymbol t|\boldsymbol s\rangle
    =\prod_{i=1}^N\langle t_i|s_i\rangle=\prod_{i=1}^N\delta_{t_i s_i}.
\end{gathered}
$$

Here $\boldsymbol s=(s_1,\ldots,s_N)$ and $\boldsymbol t=(t_1,\ldots,t_N)$ list the state labels of the particles, and $\delta_{ab}$ is the Kronecker delta. A superscript $(i)$ indicates an operator acting only on the $i$th tensor factor. Since the particles do not interact, the Hamiltonian $\hat H_N$ is a sum of one-particle Hamiltonians. Acting on a product state gives

$$
\begin{aligned}
\hat H_N|\boldsymbol s\rangle
   &=\sum_{i=1}^N\hat h^{(i)}|\boldsymbol s\rangle\\
  &=\Big(\sum_{i=1}^N\varepsilon_{s_i}\Big)|\boldsymbol s\rangle,\\
 \mathrm{e}^{-\beta\hat H_N}|\boldsymbol s\rangle
   &=\mathrm{e}^{-\beta\sum_i\varepsilon_{s_i}}|\boldsymbol s\rangle\\
  &=\Big(\prod_{i=1}^Nx_{s_i}\Big)|\boldsymbol s\rangle
     =\hat A^{\otimes N}|\boldsymbol s\rangle .
\end{aligned}
\tag{3}
$$

The lower bound on the energy makes both Boltzmann operators bounded. They agree on a complete basis, so $\mathrm{e}^{-\beta\hat H_N}=\hat A^{\otimes N}$.

What have the labels cost us? For two particles in distinct states $s$ and $t$, a trace over $\mathcal K_2$ counts $|s,t\rangle$ and $|t,s\rangle$ separately. Once we choose the exchange symmetry, these two orthogonal product states give us just one independent physical state,

$$
|\psi_\eta\rangle=\frac{1}{\sqrt{2}}\bigl(|s,t\rangle+\eta|t,s\rangle\bigr).
$$

### How permutations act

With $N$ particles the exchange condition has to hold for every pair. Let $S_N$ be the symmetric group on the particle labels. A permutation $\pi$ sends factor $i$ to position $\pi(i)$. To read the new ket from left to right, we need to know where the entry in position $i$ *came from*. That is why the inverse permutation appears in

$$
\hat U_\pi|\boldsymbol s\rangle
    =|s_{\pi^{-1}(1)},\ldots,s_{\pi^{-1}(N)}\rangle .
\tag{4}
$$

In the product $\pi\tau$, we apply $\tau$ first. Composition and preservation of the inner product follow from the two identities

$$
\begin{aligned}
\hat U_\pi\hat U_\tau|\boldsymbol s\rangle
 &=\bigotimes_{i=1}^N |s_{\tau^{-1}(\pi^{-1}(i))}\rangle\\
  &=\bigotimes_{i=1}^N |s_{(\pi\tau)^{-1}(i)}\rangle
   =\hat U_{\pi\tau}|\boldsymbol s\rangle,\\
 \langle\boldsymbol t|\hat U_\pi^\dagger\hat U_\pi|\boldsymbol s\rangle
 &=\prod_{i=1}^N\delta_{t_{\pi^{-1}(i)}s_{\pi^{-1}(i)}}\\
  &=\prod_{r=1}^N\delta_{t_r s_r}=\langle\boldsymbol t|\boldsymbol s\rangle .
\end{aligned}
$$

The second identity just reorders the factors by setting $r=\pi^{-1}(i)$. The operator $\hat U_\pi$ preserves inner products on finite linear combinations of basis vectors, so it extends by continuity to all of $\mathcal K_N$. Setting $\tau=\pi^{-1}$ in the first identity gives $\hat U_\pi\hat U_{\pi^{-1}}=\hat I_N$, where $\hat I_N$ is the identity. Thus $\hat U_\pi^\dagger=\hat U_{\pi^{-1}}$, and $\pi\mapsto\hat U_\pi$ is a unitary representation.

On the same basis we find

$$
\begin{aligned}
\hat U_\pi\hat h^{(i)}\hat U_\pi^\dagger|\boldsymbol s\rangle
    &=\varepsilon_{s_{\pi(i)}}|\boldsymbol s\rangle=\hat h^{(\pi(i))}|\boldsymbol s\rangle,\\
 \hat U_\pi\hat H_N\hat U_\pi^\dagger
    &=\sum_i\hat h^{(\pi(i))}=\hat H_N .
\end{aligned}
$$

A permutation only reorders the one-particle terms. Both the Hamiltonian and the Boltzmann operator commute with every particle permutation.

### Projecting onto physical states

The symmetrization postulate specifies how the wave function changes when we exchange the spatial and spin coordinates of two identical particles. A bosonic wave function stays the same. A fermionic wave function changes sign.

Every permutation $\pi$ is a product of transpositions. If one such decomposition uses $p$ transpositions, the determinant of the permutation matrix is $\operatorname{sgn}\pi=(-1)^p$. The parity of $p$ is therefore independent of the decomposition. The trivial and sign representations of $S_N$ are one-dimensional, with characters $\chi_+(\pi)=1$ and $\chi_-(\pi)=\operatorname{sgn}\pi$. The physical state space is

$$
\begin{gathered}
\mathcal H_{\eta,N}=\{\,|\psi\rangle\in\mathcal K_N :\\
\hat U_\pi|\psi\rangle=\chi_\eta(\pi)|\psi\rangle,\ \pi\in S_N\,\}.
\end{gathered}
\tag{5}
$$

Averaging a product state over all permutations makes it symmetric. Weighting each term by the sign of the permutation makes the average antisymmetric. A state that already has the right symmetry should come through unchanged. For that state the $N!$ weighted terms are identical, so the projector must be

$$
\hat P_{\eta,N}=\frac{1}{N!}\sum_{\pi\in S_N}\chi_\eta(\pi)\hat U_\pi .
\tag{6}
$$

The choices $\eta=+1$ and $\eta=-1$ give the symmetrizer and antisymmetrizer, respectively. For any $\gamma\in S_N$, put $\tau=\gamma\pi$. The characters are multiplicative and satisfy $\chi_\eta(\gamma^{-1})=\chi_\eta(\gamma)$, so

$$
\begin{aligned}
\hat U_\gamma\hat P_{\eta,N}
 &=\frac{1}{N!}\sum_\pi\chi_\eta(\pi)\hat U_{\gamma\pi}\\
  &=\frac{1}{N!}\sum_\tau\chi_\eta(\gamma^{-1}\tau)\hat U_\tau\\
  &=\chi_\eta(\gamma)\hat P_{\eta,N} .
\end{aligned}
\tag{7}
$$

Every projected state thus satisfies [Eq. (5)](#equation-5). Conversely, for any $|\psi\rangle\in\mathcal H_{\eta,N}$, we have $\hat P_{\eta,N}|\psi\rangle=(N!)^{-1}\sum_\pi\chi_\eta(\pi)^2|\psi\rangle=|\psi\rangle$. The range is precisely $\mathcal H_{\eta,N}$. Using [Eq. (7)](#equation-7) to compute the square and substituting $\tau=\pi^{-1}$ in the adjoint gives

$$
\begin{aligned}
\hat P_{\eta,N}^2
   &=\frac{1}{N!}\sum_\gamma\chi_\eta(\gamma)\hat U_\gamma\hat P_{\eta,N}\\
  &=\frac{1}{N!}\sum_\gamma\chi_\eta(\gamma)^2\hat P_{\eta,N}=\hat P_{\eta,N},\\
 \hat P_{\eta,N}^\dagger
   &=\frac{1}{N!}\sum_\pi\chi_\eta(\pi)^*\hat U_{\pi^{-1}}\\
  &=\frac{1}{N!}\sum_\tau\chi_\eta(\tau)\hat U_\tau=\hat P_{\eta,N} .
\end{aligned}
$$

This proves that $\hat P_{\eta,N}$ is an orthogonal projector. For $s\ne t$, we have $\hat P_{\eta,2}|s,t\rangle=(|s,t\rangle+\eta|t,s\rangle)/2=|\psi_\eta\rangle/\sqrt{2}$. Why $1/2$ here and $1/\sqrt{2}$ in the wave function? The first makes the projection idempotent. The second gives the state unit norm.

### Exclusion and the physical trace

For any $N\ge2$, antisymmetrization gives the Pauli exclusion principle directly. Suppose $s_i=s_k$ for $i\ne k$. The transposition $\tau=(i\,k)$ leaves the product state unchanged, so $\hat U_\tau|\boldsymbol s\rangle=|\boldsymbol s\rangle$. Since $\tau^{-1}=\tau$, taking the adjoint of [Eq. (7)](#equation-7) gives $\hat P_{-,N}\hat U_\tau=-\hat P_{-,N}$. It follows that

$$
\begin{gathered}
\hat P_{-,N}|\boldsymbol s\rangle
 =\hat P_{-,N}\hat U_\tau|\boldsymbol s\rangle
 =-\hat P_{-,N}|\boldsymbol s\rangle,\\
 \hat P_{-,N}|\boldsymbol s\rangle=0 .
\end{gathered}
\tag{8}
$$

For every antisymmetric state $|\psi\rangle$ we have $\langle\boldsymbol s|\psi\rangle=\langle\boldsymbol s|\hat P_{-,N}|\psi\rangle=0$. Here is the vanishing amplitude we met in the introduction, now for any number of particles. A single repeated state label suffices. For bosons, even $N$ copies of the same state survive intact, $\hat P_{+,N}|s\rangle^{\otimes N}=|s\rangle^{\otimes N}$.

To compute the canonical partition function $Z_N^{(\eta)}$, choose an orthonormal energy eigenbasis $\{|u_b\rangle\}$ of $\mathcal H_{\eta,N}$ with energies $E_{Nb}$. Complete it to an orthonormal basis of $\mathcal K_N$ with a basis $\{|v_c\rangle\}$ of the orthogonal complement. Since $\langle u_b|\hat P_{\eta,N}=\langle u_b|$ and $\langle v_c|\hat P_{\eta,N}=0$, we obtain

$$
\begin{aligned}
Z_N^{(\eta)}
  &=\sum_b\mathrm{e}^{-\beta E_{Nb}}=\operatorname{Tr}_{\mathcal H_{\eta,N}}\mathrm{e}^{-\beta\hat H_N}\\
  &=\sum_b\langle u_b|\hat P_{\eta,N}\mathrm{e}^{-\beta\hat H_N}|u_b\rangle\\
  &\quad{}+\sum_c\langle v_c|\hat P_{\eta,N}\mathrm{e}^{-\beta\hat H_N}|v_c\rangle\\
  &=\operatorname{Tr}_{\mathcal K_N}(\hat P_{\eta,N}\mathrm{e}^{-\beta\hat H_N})\\
  &=\frac{1}{N!}\sum_{\pi\in S_N}\chi_\eta(\pi)
       \operatorname{Tr}_{\mathcal K_N}(\hat U_\pi\hat A^{\otimes N}).
\end{aligned}
\tag{9}
$$

Set the vacuum energy to zero, so $Z_0^{(\eta)}=1$. There are two distinct steps in [Eq. (9)](#equation-9). Permutation symmetry lets us take the physical trace by inserting a projector. That step still works for interacting identical particles whenever the trace exists. Only in the last equality do we use the factorization in [Eq. (3)](#equation-3). For an ideal gas it lets us take the trace apart, one cycle at a time.

## 3. Permutation Cycles in the Canonical Partition Function

### 3.1. Transpositions and three-cycles

Before tackling $N$ particles, let’s do the smallest calculation in which a sign can make a difference. Write $\mathcal T_N[\pi]=\operatorname{Tr}_{\mathcal K_N}(\hat U_\pi\hat A^{\otimes N})$. With two particles we can leave the labels alone or swap them. These are the only elements of $S_2$, and their traces are

$$
\begin{aligned}
\mathcal T_2[e]&=\sum_{s,t}x_sx_t\langle s,t|s,t\rangle\\
  &=\Big(\sum_s x_s\Big)^2=Z_1(\beta)^2,\\
 \mathcal T_2[(12)]&=\sum_{s,t}\langle s,t|\hat U_{(12)}\hat A^{\otimes2}|s,t\rangle\\
  &=\sum_{s,t}x_sx_t\langle s,t|t,s\rangle\\
   &=\sum_{s,t}x_sx_t\delta_{st}\delta_{ts}\\
  &=\sum_s x_s^2=Z_1(2\beta).
\end{aligned}
\tag{10}
$$

Look at the second trace. It picks out precisely the terms with $s=t$, the very states we just ruled out for fermions. How did they get back in?

Each trace still runs over the full tensor product. The exclusion in [Eq. (8)](#equation-8) happens when we put the two traces together. Watch the coefficient of $x_s^2$.

Substituting the two traces into [Eq. (9)](#equation-9) gives

$$
\begin{aligned}
Z_2^{(\eta)}
   &=\tfrac12\big[Z_1(\beta)^2+\eta Z_1(2\beta)\big]\\
   &=\tfrac12\sum_{s\ne t}x_sx_t+\tfrac{1+\eta}{2}\sum_s x_s^2\\
  &=\sum_{s<t}x_sx_t+\tfrac{1+\eta}{2}\sum_s x_s^2 .
\end{aligned}
\tag{11}
$$

For fermions the two copies of $x_s^2$ cancel. For bosons they add, and the factor of $1/2$ leaves exactly one copy. In the remaining sum, $s<t$ counts each pair of distinct states once. Two electrons in the same spatial orbital with opposite spin projections belong in this sum. Their spin states are orthogonal even when the Hamiltonian is spin independent and their energies coincide.

For three particles, the cycle $(123)$ sends $|s,t,u\rangle$ to $|u,s,t\rangle$. Its trace is

$$
\begin{aligned}
\mathcal T_3[(123)]
   &=\sum_{s,t,u}x_sx_tx_u\langle s,t,u|u,s,t\rangle\\
  &=\sum_{s,t,u}x_sx_tx_u\delta_{su}\delta_{ts}\delta_{ut}\\
   &=\sum_{s,t}x_s^2x_t\delta_{ts}\delta_{st}\\
  &=\sum_s x_s^3=Z_1(3\beta).
\end{aligned}
\tag{12}
$$

The inverse cycle $(132)$ gives the same trace, and both three-cycles are even permutations. The transposition $(12)$ leaves the third particle in place, so we can sum over its state independently. This gives $\mathcal T_3[(12)]=\sum_{s,u}x_s^2x_u=Z_1(2\beta)Z_1(\beta)$. Counting the identity, the three transpositions, and the two three-cycles yields

$$
\begin{aligned}
Z_3^{(\eta)}=\frac{1}{3!}\Big[&Z_1(\beta)^3\\
 &+3\eta Z_1(2\beta)Z_1(\beta)\\
 &+2Z_1(3\beta)\Big].
\end{aligned}
\tag{13}
$$

A pattern is emerging. In a three-cycle, three Boltzmann factors survive but only one state label is free to vary. That is how a gas at inverse temperature $\beta$ comes to have $Z_1(3\beta)$ in its partition function.

### 3.2. Evaluating the trace one cycle at a time

Decompose $\pi$ into disjoint cycles, counting each fixed point as a cycle of length one. Denote the set of cycles by $\mathcal C(\pi)$. Since $\hat U_\pi^\dagger|\boldsymbol s\rangle=\bigotimes_i|s_{\pi(i)}\rangle$, the trace in the product basis is

$$
\begin{aligned}
\mathcal T_N[\pi]
 &=\sum_{\boldsymbol s}\langle\boldsymbol s|\hat U_\pi\hat A^{\otimes N}|\boldsymbol s\rangle\\
  &=\sum_{s_1,\ldots,s_N}\prod_{i=1}^{N}\langle s_{\pi(i)}|\hat A|s_i\rangle .
\end{aligned}
\tag{14}
$$

Take one cycle $C=(i_1\,i_2\,\ldots\,i_j)$ in [Eq. (14)](#equation-14). Write $r_\nu=s_{i_\nu}$ for $\nu=1,\ldots,j$ and close the cycle by setting $r_{j+1}=r_1$. When $j\ge2$, adjacent matrix elements share a state label. Summing over that label and using completeness gives

$$
\begin{aligned}
&\sum_{r_2}\langle r_3|\hat A|r_2\rangle\langle r_2|\hat A|r_1\rangle\\
&\quad=\langle r_3|\hat A\Big(\sum_{r_2}|r_2\rangle\langle r_2|\Big)\hat A|r_1\rangle\\
&\quad=\langle r_3|\hat A^2|r_1\rangle .
\end{aligned}
$$

Sum over $r_2,\ldots,r_j$ in turn and we are back where we started, with $r_1$ on both sides of the matrix element. The sum over that last label gives a one-particle trace,

$$
\begin{aligned}
&\sum_{r_1,\ldots,r_j}\prod_{\nu=1}^j
  \langle r_{\nu+1}|\hat A|r_\nu\rangle\\
&\quad=\sum_{r_1}\langle r_1|\hat A^j|r_1\rangle
  =\operatorname{Tr}_{\mathcal H_1}\hat A^j\\
&\quad=\sum_s\mathrm{e}^{-j\beta\varepsilon_s}
  =\sum_l\omega_l\mathrm{e}^{-j\beta\varepsilon_l}\\
&\quad=Z_1(j\beta)\equiv Q_j .
\end{aligned}
\tag{15}
$$

In the energy eigenbasis, $\langle r'|\hat A|r\rangle=x_r\delta_{r'r}$. To get a nonzero term we must have $r_1=\cdots=r_j$. Now imagine a level with just two states. Three fixed points at that level give $2^3=8$ choices of labels. Join them into a three-cycle and only two choices survive. In general a single cycle contributes $\omega_l$ choices, while $j$ fixed points give $\omega_l^j$. This is why the degeneracy appears only once in [Eq. (15)](#equation-15).

Disjoint cycles involve disjoint sets of particle labels, so their state sums are independent. Let $m_j$ count the cycles of length $j$ in $\pi$, and let $|C|$ denote the length of $C$. We obtain

$$
\begin{gathered}
\mathcal T_N[\pi]=\prod_{C\in\mathcal C(\pi)}\operatorname{Tr}_{\mathcal H_1}\hat A^{|C|}
         =\prod_{j=1}^N Q_j^{m_j},\\
 \sum_{j=1}^N j m_j=N .
\end{gathered}
\tag{16}
$$

A cycle of length $j\ge2$ is a product of $j-1$ transpositions. Multiplicativity of the one-dimensional representations gives

$$
\begin{gathered}
(i_1\,i_2\,\ldots\,i_j)=(i_1\,i_j)\cdots(i_1\,i_2),\\
 \chi_\eta(\pi)=\prod_{j=1}^N(\eta^{j-1})^{m_j}.
\end{gathered}
\tag{17}
$$

There is a small reversal of parity here. A two-cycle is odd, a three-cycle is even, and a fixed point carries the factor $\eta^0=1$. Precisely the cycles of *even* length change sign when we go from bosons to fermions.

### 3.3. Summing over cycle types

Both [Eq. (16)](#equation-16) and [Eq. (17)](#equation-17) depend only on the cycle type $(m_1,\ldots,m_N)$. The permutations of a given type form a conjugacy class in $S_N$. Conjugation by $\gamma\in S_N$ relabels each cycle $(i_1\,\ldots\,i_j)$ as $(\gamma(i_1)\,\ldots\,\gamma(i_j))$. Conversely, given two permutations of the same type, pair their cycles of equal length and match their labels in cyclic order. These matches define a conjugating permutation $\gamma$.

Line up the $N$ distinct labels. Cut the line into blocks in a prescribed order of lengths, then join the ends of each block to form a cycle. In closing the ends we lose a piece of information. Where did the block begin? The three strings $123$, $231$, and $312$ all give the same cycle, $(123)=(231)=(312)$. A $j$-cycle has $j$ such spellings. We can also reorder the $m_j$ cycles of equal length in $m_j!$ ways without changing the permutation.

Each permutation therefore appears $\prod_{j=1}^N j^{m_j}m_j!$ times among the $N!$ arrangements. This gives the standard formula for the size of a conjugacy class [[5, Proposition 1.3.2]](#ref-5),

$$
g(m_1,\ldots,m_N)=\frac{N!}{\prod_{j=1}^N j^{m_j}m_j!}.
\tag{18}
$$

Substitute [Eq. (18)](#equation-18) into [Eq. (9)](#equation-9) and sum over conjugacy classes. The two factors of $N!$ cancel, giving

$$
\begin{aligned}
&Z_N^{(\eta)}=\frac{1}{N!}\sum_{\substack{m_1,\ldots,m_N\ge0\\\sum_j j m_j=N}}
    g(m_1,\ldots,m_N)\\[-3pt]
 &\qquad\quad{}\times\prod_{j=1}^N\big(\eta^{j-1}Q_j\big)^{m_j}\\
 &=\sum_{\substack{m_1,\ldots,m_N\ge0\\\sum_j j m_j=N}}
    \prod_{j=1}^N\frac{1}{m_j!}
       \left[\frac{\eta^{j-1} Z_1(j\beta)}{j}\right]^{m_j}.
\end{aligned}
\tag{19}
$$

Every $m_j$ is a nonnegative integer. For $N=3$, the only allowed types are $(3,0,0)$, $(1,1,0)$, and $(0,0,1)$. Their coefficients are $1/6$, $\eta/2$, and $1/3$, in agreement with [Eq. (13)](#equation-13). For $\eta=+1$, [Eq. (19)](#equation-19) agrees with the path integral result of Glaum, Kleinert, and Pelster [[6, Eq. (20)]](#ref-6).

So a single cycle contributes $\eta^{j-1}Z_1(j\beta)/j$. The trace gives $Z_1(j\beta)$ and exchange supplies the sign $\eta^{j-1}$. Keep the factor $1/j$ in mind. It is there because a cycle has no preferred starting point. It will disappear as soon as we ask how many particles occupy a level.

## 4. The Grand Partition Function from Exchange Cycles

For a gas of exactly three particles, choosing a two-cycle leaves room for just one fixed point. More generally, the counts $m_j$ have to fit together so that $\sum_j jm_j=N$. In the grand canonical ensemble we sum over $N$. Now we can choose the cycles freely and let them tell us how many particles we have.

Let $\mu$ be the chemical potential. Following Wang’s Eq. (8.1.9), set $\alpha=-\mu/(kT)$ and define the fugacity $z=\mathrm{e}^{-\alpha}$. By Eq. (9.10.6) of the textbook [[4, p. 239]](#ref-4), the grand partition function is

$$
\begin{aligned}
\Xi_\eta(z)&=\sum_{N=0}^{\infty}\sum_b\mathrm{e}^{-\beta(E_{Nb}-\mu N)}\\
  &=\sum_{N=0}^{\infty}z^N Z_N^{(\eta)} .
\end{aligned}
\tag{20}
$$

Since $z^N=\prod_j(z^j)^{m_j}$, each cycle of length $j$ in [Eq. (19)](#equation-19) acquires a factor $z^j$. Write

$$
w_j(z)=\frac{\eta^{j-1}}{j}\,z^j Z_1(j\beta).
$$

First impose a positive integer cutoff $L$ on the cycle length and denote the resulting sum by $\Xi_{\eta,L}$. Every tuple of nonnegative integers $(m_1,\ldots,m_L)$ determines exactly one particle number $N=\sum_{j=1}^L jm_j$. Summing over $N$ therefore counts every tuple once,

$$
\begin{aligned}
\Xi_{\eta,L}
 &=\sum_{N=0}^{\infty}\ \sum_{\substack{m_1,\ldots,m_L\ge0\\\sum_j j m_j=N}}
       \prod_{j=1}^L\frac{w_j(z)^{m_j}}{m_j!}\\
  &=\sum_{m_1=0}^{\infty}\cdots\sum_{m_L=0}^{\infty}
       \prod_{j=1}^L\frac{w_j(z)^{m_j}}{m_j!}\\
 &=\prod_{j=1}^L\left[\sum_{m=0}^{\infty}\frac{w_j(z)^m}{m!}\right]\\
  &=\prod_{j=1}^L\mathrm{e}^{w_j(z)}
   =\exp\!\left(\sum_{j=1}^L w_j(z)\right).
\end{aligned}
\tag{21}
$$

There are only $L$ exponential series here, each absolutely convergent, so the rearrangement is legitimate. The factorial $m_j!$ that we picked up by reordering equal-length cycles has done something useful. It turns the sum over any number of copies of a cycle into an exponential. Take the logarithm and we are left with one term for each possible length.

Let $\varepsilon_{\min}$ be the lowest one-particle energy and $x_*=\mathrm{e}^{-\beta\varepsilon_{\min}}$. For level $l$ write $q_l=z\mathrm{e}^{-\beta\varepsilon_l}=\mathrm{e}^{-\beta(\varepsilon_l-\mu)}$. Its maximum over the levels is $\rho=zx_*$. First suppose $0<\rho<1$. Absolute convergence allows us to let $L\to\infty$ and use [Eq. (15)](#equation-15) to exchange the sums over cycle lengths and levels, as shown in [Appendix A](#appendix-a). We obtain

$$
\begin{aligned}
\ln\Xi_\eta
  &=\sum_{j=1}^{\infty}w_j(z)
    =\sum_{j=1}^{\infty}\frac{\eta^{j-1}}{j}z^j Z_1(j\beta)\\
  &=\sum_{j=1}^{\infty}\frac{\eta^{j-1}}{j}
      \sum_l\omega_l\big(z\mathrm{e}^{-\beta\varepsilon_l}\big)^j\\
  &=\sum_l\omega_l\sum_{j=1}^{\infty}\frac{\eta^{j-1}q_l^j}{j}.
\end{aligned}
\tag{22}
$$

The first line agrees with the expansion of Schmidt and Schnack [[7, Eq. (6)]](#ref-7). I like the last line for the two ways it can be read. Follow the powers of $q_l$ and you see the cycles in order of length. Step back and the whole inner sum is the Taylor series of a logarithm.

For $0\le q<1$, the geometric series converges uniformly over the interval of integration $0\le u\le q$. Termwise integration gives

$$
\begin{aligned}
\sum_{j=1}^{\infty}\frac{\eta^{j-1}q^j}{j}
 &=\int_0^q\sum_{j=1}^{\infty}(\eta u)^{j-1}\,\mathrm{d} u\\
  &=\int_0^q\frac{\,\mathrm{d} u}{1-\eta u}\\
  &=-\eta\ln(1-\eta q).
\end{aligned}
$$

Substituting this identity into [Eq. (22)](#equation-22) and exponentiating gives

$$
\begin{aligned}
\ln\Xi_\eta&=-\eta\sum_l\omega_l\ln(1-\eta q_l),\\
 \Xi_\eta&=\prod_l(1-\eta q_l)^{-\eta\omega_l}\\
  &=\begin{cases}
    \displaystyle\prod_l(1-q_l)^{-\omega_l},&\text{Bose gas},\\[3pt]
    \displaystyle\prod_l(1+q_l)^{\omega_l},&\text{Fermi gas}.
   \end{cases}
\end{aligned}
\tag{23}
$$

These products agree with Wang’s Eqs. (8.1.2) and (8.1.12) [[4, pp. 187–188]](#ref-4). We can now fill in the list of occupations we left blank in the introduction. Split the factor for level $\varepsilon_l$ into $\omega_l$ identical factors, one per state. The exponent of $q_l$ counts the particles in that state.

For bosons the factor is $(1-q_l)^{-1}=1+q_l+q_l^2+\cdots$. Every occupation occurs. For fermions it is just $1+q_l$. The missing $q_l^2$ is the cancellation we saw in [Eq. (11)](#equation-11). The exclusion proved in [Eq. (8)](#equation-8) rules out every higher power as well.

For a Bose gas we must have $\mu<\varepsilon_{\min}$. Otherwise the configurations with all particles in a single ground state already give the divergent sum $\sum_{N\ge0}\rho^N$. A Fermi gas has no such restriction. [Appendix B](#appendix-b) shows that the fermionic product in [Eq. (23)](#equation-23) still equals the grand partition function in [Eq. (20)](#equation-20) when $\rho\ge1$.

## 5. Exchange Symmetry and Mean Occupation Numbers

### 5.1. Shifting a level and measuring the change in the grand potential

How can we count the particles at a level without looking at them one by one? Imagine raising the level by a small energy $\Delta$. If it is empty, the energy of the gas stays put. If there are three particles there, the energy rises by $3\Delta$. The slope gives us the occupation.

The one-particle projector onto the level and the corresponding $N$-particle number operator are

$$
\hat\Pi_l=\sum_{s\in\mathcal S_l}|s\rangle\langle s|,\qquad
 \hat a_l^{(N)}=\sum_{i=1}^{N}\hat\Pi_l^{(i)} .
$$

Using $\hat h=\sum_l\varepsilon_l\hat\Pi_l$ and the additivity of the Hamiltonian gives

$$
\begin{gathered}
\hat H_N=\sum_i\sum_l\varepsilon_l\hat\Pi_l^{(i)}
          =\sum_l\varepsilon_l\hat a_l^{(N)},\\
 \sum_l\hat a_l^{(N)}=N\hat I_N .
\end{gathered}
\tag{24}
$$

For one particle the projectors satisfy $\hat\Pi_l\hat\Pi_r=\delta_{lr}\hat\Pi_l$. Projectors acting on different particles commute. Moreover, $\hat U_\pi\hat a_l^{(N)}\hat U_\pi^\dagger=\sum_i\hat\Pi_l^{(\pi(i))}=\hat a_l^{(N)}$. Thus the number operators commute with one another and preserve the physical state space. We can choose the vectors $|u_b\rangle$ in $\mathcal H_{\eta,N}$ to be simultaneous eigenstates of these operators. Denote their occupation numbers by $a_{l,Nb}$. Their energies are $E_{Nb}=\sum_l\varepsilon_l a_{l,Nb}$.

In this thought experiment we move $\varepsilon_l$ by $\Delta$ and hold every other energy, all eigenstates, and all degeneracies fixed. Then

$$
\begin{aligned}
\hat h(\Delta)&=\hat h+\Delta\hat\Pi_l,\\
\hat H_N(\Delta)&=\hat H_N+\Delta\hat a_l^{(N)},\\
E_{Nb}(\Delta)&=E_{Nb}+\Delta a_{l,Nb},\\
\left.\frac{\partial E_{Nb}(\Delta)}{\partial\Delta}\right|_{\Delta=0}&=a_{l,Nb}.
\end{aligned}
\tag{25}
$$

Throughout, differentiation with respect to $\varepsilon_l$ means making the variation in [Eq. (25)](#equation-25) at fixed $T,V,\mu$. Write $p_{Nb}=z^N\mathrm{e}^{-\beta E_{Nb}}/\Xi_\eta$ for the grand canonical probability of microstate $(N,b)$ and $J=-kT\ln\Xi_\eta$ for the grand potential. Differentiating [Eq. (20)](#equation-20) gives

$$
\begin{aligned}
\frac{\partial\Xi_\eta}{\partial\varepsilon_l}
  &=\left.\frac{\partial}{\partial\Delta}
      \sum_{N,b}z^N\mathrm{e}^{-\beta(E_{Nb}+\Delta a_{l,Nb})}\right|_{\Delta=0}\\
  &=-\beta\sum_{N,b}a_{l,Nb} z^N\mathrm{e}^{-\beta E_{Nb}},\\
 \bar a_l
  &=\sum_{N,b}p_{Nb}\,a_{l,Nb}
   =-\frac{1}{\beta\Xi_\eta}\frac{\partial\Xi_\eta}{\partial\varepsilon_l}\\
  &=-\frac{1}{\beta}\frac{\partial\ln\Xi_\eta}{\partial\varepsilon_l}\\
  &=\left(\frac{\partial J}{\partial\varepsilon_l}\right)_{T,V,\mu,\{\varepsilon_r\}_{r\ne l}} .
\end{aligned}
\tag{26}
$$

The definition of $J$ follows Wang’s Eq. (8.1.14). [Equation (26)](#equation-26) is the special case of his Eq. (9.11.3) in which $\varepsilon_l$ serves as the external parameter [[4, pp. 188 and 239]](#ref-4). [Appendix C](#appendix-c) justifies differentiating under the sum.

### 5.2. How the two signs arise

The product formula would give us the answer in a line. I want to linger over the cycle expansion, because here we can still see where the signs come from. For $0<\rho<1$, take [Eq. (22)](#equation-22) one cycle at a time. The one-particle Boltzmann operator $\hat A=\sum_r\mathrm{e}^{-\beta\varepsilon_r}\hat\Pi_r$ satisfies

$$
-\frac{1}{\beta}\frac{\partial\hat A}{\partial\varepsilon_l}
   =\mathrm{e}^{-\beta\varepsilon_l}\hat\Pi_l=\hat\Pi_l\hat A .
$$

Differentiating a factor of $\hat A$ inserts the level projector $\hat\Pi_l$ and multiplies the term by $-\beta$. Applying the product rule to [Eq. (15)](#equation-15) gives

$$
\begin{aligned}
&-\frac{1}{\beta}\frac{\partial Z_1(j\beta)}{\partial\varepsilon_l}\\
&\quad=\sum_{\nu=1}^{j}\operatorname{Tr}_{\mathcal H_1}\!\left(
     \hat A^{\nu-1}(\hat\Pi_l\hat A)\hat A^{j-\nu}\right)\\
&\quad=j\operatorname{Tr}_{\mathcal H_1}(\hat\Pi_l\hat A^j)\\
&\quad=j\sum_{s\in\mathcal S_l}\mathrm{e}^{-j\beta\varepsilon_s}
   =j\omega_l\mathrm{e}^{-j\beta\varepsilon_l}.
\end{aligned}
\tag{27}
$$

Think back to the three ways of writing $(123)$. With no mark on the cycle, we had to divide by three. Now the derivative has marked one of the three positions, and it can do so in three ways.

For a cycle of length $j$, all $j$ choices give the same trace because $\hat\Pi_l$ commutes with $\hat A$. That factor of $j$ cancels the $1/j$ in [Eq. (19)](#equation-19).

Putting [Eq. (22)](#equation-22) into [Eq. (26)](#equation-26) and using [Eq. (27)](#equation-27) gives

$$
\begin{aligned}
\bar a_l
  &= \sum_{j=1}^\infty\left(-\frac{1}{\beta}\frac{\partial w_j(z)}{\partial\varepsilon_l}\right)\\
  &= \sum_{j=1}^\infty \frac{\eta^{j-1}z^j}{j}\,
                    j\omega_l\mathrm{e}^{-j\beta\varepsilon_l}\\
  &=\omega_l\sum_{j=1}^{\infty}\eta^{j-1}q_l^j .
\end{aligned}
\tag{28}
$$

In [Eq. (28)](#equation-28) we can still read the cycle length from the power of $q_l$. Writing out the first few terms for $\eta=+1$ and $\eta=-1$ gives

$$
\begin{aligned}
\eta=+1,\quad \frac{\bar a_l}{\omega_l}
 &=q_l+q_l^2+q_l^3+\cdots\\
 &=\frac{q_l}{1-q_l},\\[4pt]
\eta=-1,\quad \frac{\bar a_l}{\omega_l}
 &=q_l-q_l^2+q_l^3-\cdots\\
 &=\frac{q_l}{1+q_l}.
\end{aligned}
\tag{29}
$$

There is the plus sign. The even-length cycles enter with a minus sign for fermions, so the common ratio of the geometric series is $-q_l$. Subtract that ratio from one and the denominator becomes $1-(-q_l)=1+q_l$.

There is a catch. Set $\mu=\varepsilon_{\min}$ for a Fermi gas. The series for a ground state in [Eq. (29)](#equation-29) reads $1-1+1-\cdots$. It does not converge, even though the mean occupation is perfectly well defined.

To cover every allowed chemical potential, return to the product in [Eq. (23)](#equation-23). Only the factor $\Xi_{\eta,l}=(1-\eta q_l)^{-\eta\omega_l}$ depends on $\varepsilon_l$. Since $\partial q_l/\partial\varepsilon_l=-\beta q_l$, direct differentiation gives

$$
\begin{aligned}
\bar a_l
  &=\frac{\eta\omega_l}{\beta}\frac{-\eta\,\partial q_l/\partial\varepsilon_l}{1-\eta q_l}\\
  &=\frac{\omega_l q_l}{1-\eta q_l}
  =\frac{\omega_l}{\mathrm{e}^{\alpha+\beta\varepsilon_l}-\eta}.
\end{aligned}
\tag{30}
$$

For a fermionic level at $\varepsilon_l=\mu$, this gives $\bar a_l/\omega_l=1/2$. The substitution $q_l=\mathrm{e}^{-\alpha-\beta\varepsilon_l}$ also connects the level derivative at fixed $\beta$ to Wang’s Eq. (9.12.8) [[4, p. 243]](#ref-4) through the identity

$$
-\frac{1}{\beta}\frac{\partial\ln\Xi_{\eta,l}}{\partial\varepsilon_l}
 =q_l\frac{\partial\ln\Xi_{\eta,l}}{\partial q_l}
 =-\frac{\partial\ln\Xi_{\eta,l}}{\partial\alpha}.
$$

To find the mean occupation $f_s$ of a particular state $|s\rangle$ at level $\varepsilon_l$, replace $\hat\Pi_l$ in [Eq. (25)](#equation-25) by $|s\rangle\langle s|$. The number operator is now $\hat n_s^{(N)}=\sum_i(|s\rangle\langle s|)^{(i)}$. Let $\Xi_\eta^{(s)}(\Delta)$ be the grand partition function after raising the energy of this state alone by $\Delta$. Only one of the $\omega_l$ identical factors changes, so

$$
\begin{aligned}
\frac{\Xi_\eta^{(s)}(\Delta)}{\Xi_\eta^{(s)}(0)}
   &=\left(\frac{1-\eta q_l\mathrm{e}^{-\beta\Delta}}{1-\eta q_l}\right)^{-\eta},\\
 f_s&=-\left.\frac1\beta\frac{\partial}{\partial\Delta}
      \ln\frac{\Xi_\eta^{(s)}(\Delta)}{\Xi_\eta^{(s)}(0)}\right|_{\Delta=0}\\
  &=\frac{q_l}{1-\eta q_l}=\frac{\bar a_l}{\omega_l}.
\end{aligned}
\tag{31}
$$

Every state at the same level has the same mean occupation. With $\alpha=-\beta\mu$, we finally have

$$
\begin{aligned}
f_s&=\frac{1}{\mathrm{e}^{\alpha+\beta\varepsilon_s}-\eta}\\
  &=\begin{cases}
   \displaystyle\frac{1}{\mathrm{e}^{(\varepsilon_s-\mu)/(kT)}-1},&\text{bosons},\\[6pt]
   \displaystyle\frac{1}{\mathrm{e}^{(\varepsilon_s-\mu)/(kT)}+1},&\text{fermions}.
  \end{cases}
\end{aligned}
\tag{32}
$$

[Equation (30)](#equation-30) reproduces Wang’s Eqs. (9.12.20) and (9.12.22) [[4, p. 245]](#ref-4). Compare [Eq. (32)](#equation-32) with his Eq. (6.7.10). The algebra looks the same. The difference is in the star we paused over in the introduction. There, $a_l^\star/\omega_l$ came from the most probable distribution. Here, $f_s$ is the grand canonical mean for one state. Neither $a_l$ nor $\omega_l$ has to be large. The answer holds even for a finite system.

Take the fermionic state at $\varepsilon_s=\mu$ where the series failed us. Its empty and occupied configurations have equal weight in [Eq. (23)](#equation-23). A measurement gives zero or one particle, each with probability one half. That is the whole meaning of $f_s=1/2$.

## 6. The Classical Limit

For $s\in\mathcal S_l$, the condition $\varepsilon_l-\mu\gg kT$ implies $q_l=\mathrm{e}^{-\beta(\varepsilon_l-\mu)}\ll1$. Expanding [Eq. (32)](#equation-32) gives

$$
f_s=\frac{q_l}{1-\eta q_l}=q_l+\eta q_l^2+O(q_l^3).
$$

At first order the two gases are indistinguishable. A one-cycle leaves its particle where it is, so it never tests the exchange symmetry. The first correction comes from swapping a pair. At the same $T$ and $\mu$, that swap raises the bosonic mean above the Boltzmann value and lowers the fermionic mean below it.

This approximation can hold in the high-energy tail alone. For it to hold at every level, we need $\rho=\mathrm{e}^{-\beta(\varepsilon_{\min}-\mu)}\ll1$. With the ground-state energy set to zero, this is equivalent to $\mathrm{e}^{\alpha}\gg1$. The identity $f_s-q_l=\eta q_l f_s$ gives the Boltzmann distribution of Wang’s Eqs. (6.8.1) and (6.8.5) [[4, pp. 154–155]](#ref-4) together with a bound on the relative error,

$$
\begin{gathered}
\bar a_l\simeq\omega_l\mathrm{e}^{-\alpha-\beta\varepsilon_l},\\
 \frac{|f_s-q_l|}{f_s}=q_l\le\rho .
\end{gathered}
\tag{33}
$$

Suppose the mean total particle number $\bar N=\sum_l\bar a_l$ is given. Summing $\bar a_l-\omega_l q_l=\eta q_l\bar a_l$ over the levels yields $|\bar N-zZ_1(\beta)|=\sum_l q_l\bar a_l\le\rho\bar N$. We can therefore write the normalized mean occupation as

$$
\begin{aligned}
\frac{\bar a_l}{\bar N}
 &=\frac{\omega_l\mathrm{e}^{-\beta\varepsilon_l}}{Z_1(\beta)}
   \frac{zZ_1(\beta)/\bar N}{1-\eta q_l}\\
  &=\frac{\omega_l\mathrm{e}^{-\beta\varepsilon_l}}{Z_1(\beta)}[1+O(\rho)] .
\end{aligned}
\tag{34}
$$

The numerator and denominator of the correction factor each differ from one by at most $\rho$. The approximation is thus uniform in $l$. Its leading term is the Boltzmann distribution normalized by the mean particle number [[4, p. 157, Eqs. (7.1.2) and (7.1.3)]](#ref-4).

## 7. Conclusion

We began with two particles in the same state. Exchanging them left the ket on the page unchanged. For fermions the amplitude had to vanish. For bosons it could be finite. In an ideal gas we can follow that small calculation through an arbitrary number of particles, because the trace of a permutation factors over its cycles.

What I like best about the derivation is the fate of the starting point. In counting permutations we went to some trouble to forget where each cycle began. In measuring an occupation we marked a place on that same cycle. The two operations cancel each other’s factors of $j$, leaving a geometric series wherever the expansion converges.

The minus sign we set out to follow is still there, on every even-length cycle. It makes the fermionic series alternate and gives us the $+1$ in the Fermi–Dirac denominator. The bosonic terms all add, giving the $-1$ in the Bose–Einstein denominator. In the dilute limit both series begin and nearly end with the same Boltzmann term. A cycle of length one has no exchange to record.

## Acknowledgments

I thank my instructor for suggesting that we explore different mathematical routes to familiar results in statistical physics.

---

## Appendix A. Convergence of the Traces and the Cycle Expansion

On a separable one-particle Hilbert space, the finite-trace condition in [Eq. (2)](#equation-2) makes the positive operator $\hat A=\mathrm{e}^{-\beta\hat h}$ trace class and hence compact and self-adjoint. For any nonzero vector $v$, let $\nu_v$ be the spectral measure of $\hat h$ associated with $v$. With $E'$ as the integration variable,

$$
\|\hat A v\|^2=\int_{\mathbb R}\mathrm{e}^{-2\beta E'}\,\mathrm{d}\nu_v(E')>0 .
$$

It follows that $\ker\hat A=\{0\}$. By the spectral theorem for compact self-adjoint operators, $\hat A$ has a complete orthonormal eigenbasis with eigenvalues $x_s>0$. The relation $\varepsilon_s=-\beta^{-1}\ln x_s$ makes this an eigenbasis of $\hat h$ as well. The largest eigenvalue $x_*$ corresponds to the one-particle ground-state energy.

For [Eq. (3)](#equation-3), write $E_{\boldsymbol s}=\sum_i\varepsilon_{s_i}$. In the product basis, $\hat H_N$ is the self-adjoint diagonal operator with entries $E_{\boldsymbol s}$. Its domain consists of vectors $\sum_{\boldsymbol s}c_{\boldsymbol s}|\boldsymbol s\rangle\in\mathcal K_N$ satisfying $\sum_{\boldsymbol s}|E_{\boldsymbol s}c_{\boldsymbol s}|^2<\infty$. Permutations of the particles preserve this condition.

First sum over finitely many states and then take the monotone limit. This yields

$$
\begin{gathered}
Q_j=\sum_s x_s x_s^{j-1}\le x_*^{j-1}Z_1(\beta),\\
\begin{aligned}
\operatorname{Tr}_{\mathcal K_N}\hat A^{\otimes N}
 &=\sum_{s_1,\ldots,s_N}\prod_{i=1}^N x_{s_i}\\
 &=\left(\sum_s x_s\right)^N\\
 &=Z_1(\beta)^N<\infty .
\end{aligned}
\end{gathered}
\tag{A1}
$$

The product of a trace-class operator and a bounded operator is trace class. We may therefore change the basis used to evaluate the trace in [Eq. (9)](#equation-9). In the energy eigenbasis, each summand in [Eq. (14)](#equation-14) has absolute value at most $\prod_i x_{s_i}$, which allows us to rearrange the sum by cycles.

Now regard $z$ as the variable in a power series. For $|z|x_*<1$, [Eq. (A1)](#equation-A1) gives

$$
\begin{aligned}
\sum_{j=1}^\infty\frac{|z|^jQ_j}{j}
 &\le |z|Z_1(\beta)\sum_{j=1}^\infty(|z|x_*)^{j-1}\\
  &=\frac{|z|Z_1(\beta)}{1-|z|x_*}.
\end{aligned}
\tag{A2}
$$

Taking absolute values before summing over cycle counts in [Eq. (21)](#equation-21) gives $\exp(\sum_{j=1}^L|z|^jQ_j/j)$. This expression increases monotonically with $L$ and is bounded above by the exponential of the right-hand side of [Eq. (A2)](#equation-A2). For any fixed $N$, every permutation is included once $L\ge N$. We may therefore interchange the limit $L\to\infty$ and the sum over $N$. The identity $\sum_{j,l}\omega_l|q_l|^j/j=\sum_j|z|^j Q_j/j$ also justifies exchanging the sums over $j$ and $l$ in [Eq. (22)](#equation-22).

## Appendix B. The Fermi Gas at Any Finite Chemical Potential

Retain only the first $M$ one-particle eigenstates and denote the corresponding fermionic canonical partition function by $Z_{N,M}^{(-)}$. Near $z=0$, [Eqs. (20)](#equation-20) and [(23)](#equation-23) give the same power series. Expanding the finite product and comparing coefficients gives

$$
\begin{aligned}
&\prod_{s=1}^M(1+zx_s)\\
&\quad=\sum_{N=0}^M z^N\sum_{1\le s_1<\cdots<s_N\le M}x_{s_1}\cdots x_{s_N},\\[4pt]
&0\le Z_{N,M}^{(-)}\\
&\quad=\sum_{1\le s_1<\cdots<s_N\le M}x_{s_1}\cdots x_{s_N}\\
&\quad\le\frac{(\sum_{s=1}^M x_s)^N}{N!}\le\frac{Z_1(\beta)^N}{N!}.
\end{aligned}
\tag{B1}
$$

The constant term is one, and the coefficients vanish for $N>M$. For the upper bound, observe that every set of $N$ distinct indices occurs in all $N!$ orders in $(\sum_{s=1}^M x_s)^N$. At fixed $N$, [Eq. (19)](#equation-19) is a polynomial in $Q_1,\ldots,Q_N$. Since $\sum_{s=1}^M x_s^j\to Q_j$, we have $Z_{N,M}^{(-)}\to Z_N^{(-)}$.

For any finite $z$, the majorant sums to $\sum_N |z|^NZ_1(\beta)^N/N!=\exp(|z|Z_1(\beta))<\infty$. The dominated convergence theorem therefore gives

$$
\begin{aligned}
\lim_{M\to\infty}\prod_{s=1}^M(1+zx_s)
   &=\lim_{M\to\infty}\sum_{N\ge0}z^N Z_{N,M}^{(-)}\\
  &=\sum_{N\ge0}z^N Z_N^{(-)}=\Xi_-(z).
\end{aligned}
$$

For $z>0$, the logarithm also converges because $0\le\sum_s\ln(1+zx_s)\le zZ_1(\beta)$. The fermionic product thus gives the mean occupations even when $\mu\ge\varepsilon_{\min}$.

## Appendix C. Differentiation Under the Sum

For a positive fugacity $z$ at which the grand partition function is finite, choose an energy $d>0$ such that $\Xi_\eta(z\mathrm{e}^{2\beta d})<\infty$. For a Bose gas, choose $2\beta d<-\ln\rho$. For a Fermi gas, any finite $d>0$ works.

When $|\Delta|\le d$, the bounds $0\le a_{l,Nb}\le N$ and $\beta dN\le\mathrm{e}^{\beta dN}$ imply

$$
\begin{aligned}
&\left|\frac{\partial}{\partial\Delta}
  z^N\mathrm{e}^{-\beta(E_{Nb}+\Delta a_{l,Nb})}\right|\\
&\quad\le\beta N\mathrm{e}^{\beta dN}z^N\mathrm{e}^{-\beta E_{Nb}}\\
&\quad\le\frac{1}{d}(z\mathrm{e}^{2\beta d})^N\mathrm{e}^{-\beta E_{Nb}} .
\end{aligned}
$$

The upper bound is independent of $\Delta$ and sums over $N,b$ to $d^{-1}\Xi_\eta(z\mathrm{e}^{2\beta d})$. If we shift just one state, its occupation likewise lies between zero and $N$. This justifies termwise differentiation in [Eq. (26)](#equation-26) and [Eq. (31)](#equation-31).

In [Eq. (27)](#equation-27), shifting a level affects only the $\omega_l$ states in $\mathcal S_l$. By [Eq. (2)](#equation-2), $\omega_l$ is finite, so differentiating a single cycle trace involves only finitely many terms. For $\rho<1$, choose $d$ small enough that $\rho\mathrm{e}^{\beta d}<1$. Let $Q_j(\Delta)$ denote $Z_1(j\beta)$ after raising level $\varepsilon_l$ by $\Delta$. Then

$$
\begin{aligned}
&\sum_{j\ge1}\left|\frac{\eta^{j-1}z^j}{j}
       \frac{\partial Q_j(\Delta)}{\partial\Delta}\right|\\
&\quad\le\beta\omega_l\sum_{j\ge1}(\rho\mathrm{e}^{\beta d})^j\\
&\quad=\beta\omega_l\frac{\rho\mathrm{e}^{\beta d}}{1-\rho\mathrm{e}^{\beta d}} .
\end{aligned}
$$

The derivative series converges uniformly for $|\Delta|\le d$. We may therefore differentiate [Eq. (22)](#equation-22) term by term to obtain [Eq. (28)](#equation-28).

---

## References

1. E. Fermi. [Zur Quantelung des idealen einatomigen Gases](https://doi.org/10.1007/BF01400221). *Zeitschrift für Physik* **36**, 902–912 (1926).
2. A. Einstein. Quantentheorie des einatomigen idealen Gases. *Sitzungsberichte der Preussischen Akademie der Wissenschaften, Physikalisch-mathematische Klasse*, 261–267 (1924). [English translation by L. Amendola](https://www.thphys.uni-heidelberg.de/~amendola/otherstuff/einstein-paper-v2.pdf).
3. P. A. M. Dirac. [On the theory of quantum mechanics](https://doi.org/10.1098/rspa.1926.0133). *Proceedings of the Royal Society of London A* **112**, 661–677 (1926).
4. Zhicheng Wang. [*Thermodynamics and Statistical Physics*](https://xuanshu.hep.com.cn/front/h5Mobile/bookDetails?bookId=5ce43181b0b2bda7c523b60a), 6th ed. Higher Education Press, Beijing (2019). In Chinese, first printing, December 2019. ISBN 978-7-04-052040-8.
5. R. P. Stanley. [*Enumerative Combinatorics*](https://doi.org/10.1017/CBO9781139058520), vol. 1, 2nd ed. Cambridge University Press, Cambridge (2011).
6. K. Glaum, H. Kleinert, and A. Pelster. [Condensation of ideal Bose gas confined in a box within a canonical ensemble](https://doi.org/10.1103/PhysRevA.76.063604). *Physical Review A* **76**, 063604 (2007).
7. H.-J. Schmidt and J. Schnack. [Investigations on finite ideal quantum gases](https://doi.org/10.1016/S0378-4371(98)00288-X). *Physica A* **260**, 479–489 (1998).
