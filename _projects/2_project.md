---
layout: page
title: HRTF Upsampling
description: Machine-learning methods and international benchmarking for efficient personalised HRTF measurement
question: Can we personalise spatial audio for headphones by measuring how sound reaches a listener's ears from just a few directions and predicting the rest?
details:
  - Ongoing research · Aidan Hogg and Johan Pauwels
  - Papers, code and the LAP24 challenge on the project page
img: assets/img/viabal_acquisition.png
importance: 2
category: current
---

<figure class="vb-project-figure vb-project-figure-wide">
  <img
    src="/assets/img/projects/hrtf-upsampling-overview.webp"
    alt="From a full HRTF measurement of 1,550 directions, only 20 positions are kept; a GAN then upsamples them to 1,280 positions on a flattened cube"
  >
  <figcaption>From 20 measured positions back to 1,280 with a GAN. Images adapted from Hogg et al., <a href="https://doi.org/10.1109/TASLP.2024.3375635">IEEE/ACM TASLP 2024</a>.</figcaption>
</figure>

Head-related transfer functions (HRTFs) describe how the head and ears filter sound arriving from each direction. Personalised HRTFs can improve spatial localisation and immersion, but obtaining a sufficiently dense set of individual measurements is time-consuming and requires specialist facilities. Aidan Hogg's research develops machine-learning methods for reconstructing high-spatial-resolution HRTFs from only a small number of measured directions, making personalised spatial audio more practical and scalable.

This research has progressed from generative adversarial networks operating on spatial and spherical-harmonic representations, through denoising and autoencoder-based approaches, to spatially aware transformer architectures. The work considers not only spectral reconstruction accuracy, but also spatial consistency and perceptually relevant evaluation.

Aidan Hogg was also chair of dissemination and Task 2 lead for the [Listener Acoustic Personalisation Challenge 2024 (LAP24)](https://www.imperial.ac.uk/sonicom/lap-challenge/): he led the implementation of its HRTF-upsampling task and evaluation framework, led the evaluation of the submissions, and co-chaired the challenge session at EUSIPCO 2024 with Michele Geronazzo, presenting the Task 2 results. LAP24 established an international benchmark through which algorithmic and machine-learning approaches could be compared using common datasets, metrics and perceptual evaluation.

Johan Pauwels' work addresses the data behind these methods. He developed the [Hartufo toolkit](https://github.com/jpauwels/hartufo) for machine learning with HRTF data, studied how differences between HRTF measurement setups affect machine learning, and has worked on time-of-arrival estimation and phase unwrapping of HRTFs. He also contributed to LAP24's Task 1 on HRTF dataset harmonisation and to the SONICOM HRTF dataset.

## Selected publications

- **HRTFformer: A Spatially-Aware Transformer for Individual HRTF Upsampling in Immersive Audio Rendering**  
  _IEEE Transactions on Multimedia_, 2026.  
  [Paper](https://ieeexplore.ieee.org/document/11656825)

- **Listener Acoustic Personalisation Challenge LAP24: Perceptual Evaluation of HRTF Upsampling**  
  _EAA Forum Acusticum, European Congress on Acoustics_, 2026.  
  [Paper](https://dael.euracoustics.org/confs/fa2026/pdf/000493.pdf) |
  [Code](https://github.com/f-brinkmann/LAP24_task2_perceptual)

- **A Machine Learning Approach for Denoising and Upsampling HRTFs**  
  _European Signal Processing Conference (EUSIPCO)_, 2025.  
  [Paper](https://ieeexplore.ieee.org/document/11226138)

- **Listener Acoustic Personalisation Challenge – LAP24: Head-Related Transfer Function Upsampling**  
  _IEEE Open Journal of Signal Processing_, 2025.  
  [Paper](https://ieeexplore.ieee.org/document/11078906) |
  [Challenge](https://www.imperial.ac.uk/sonicom/lap-challenge/) |
  [Code](https://github.com/Audio-Experience-Design/LAPChallenge)

- **Listener Acoustic Personalization Challenge – LAP24: Head-Related Transfer Function Dataset Harmonization**  
  _IEEE Open Journal of Signal Processing_, 2025.  
  [Paper](https://ieeexplore.ieee.org/document/11097362) |
  [Code](https://github.com/jpauwels/lap-task1)

- **Head-Related Transfer Function Upsampling Using an Autoencoder-Based Generative Adversarial Network with Evaluation Framework**  
  _Journal of the Audio Engineering Society_, 2025.  
  [Paper](https://aes2.org/publications/elibrary-page/?id=22954)

- **HRTF Upsampling With a Generative Adversarial Network Using a Gnomonic Equiangular Projection**  
  _IEEE/ACM Transactions on Audio, Speech, and Language Processing_, 2024.  
  [Paper](https://doi.org/10.1109/TASLP.2024.3375635)

- **HRTF Spatial Upsampling in the Spherical Harmonics Domain Employing a Generative Adversarial Network**  
  _International Conference on Digital Audio Effects (DAFx)_, 2024.  
  [Paper](https://dafx.de/paper-archive/2024/papers/DAFx24_paper_10.pdf)

- **Time-of-arrival Estimation and Phase Unwrapping of Head-related Transfer Functions With Integer Linear Programming**  
  _156th Convention of the Audio Engineering Society_, 2024.  
  [Paper](https://arxiv.org/abs/2405.06804) |
  [Code](https://github.com/iamycy/hrtf-ilp)

- **The Hartufo toolkit for machine learning with HRTF data**  
  _AES International Conference on Spatial and Immersive Audio_, 2023.  
  [Paper](https://aes2.org/publications/elibrary-page/?id=22195) |
  [Code](https://github.com/jpauwels/hartufo)

- **On The Relevance Of The Differences Between HRTF Measurement Setups For Machine Learning**  
  _IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)_, 2023.  
  [Paper](https://doi.org/10.1109/icassp49357.2023.10096689)

[All VIABAL publications →](/publications/)
