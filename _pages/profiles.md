---
layout: profiles
permalink: /people/
title: People
description: Members of VIABAL
nav: true
nav_order: 2

profiles:
  # if you want to include more than one profile, just replicate the following block
  # and create one content file for each profile inside _pages/
  - align: right
    name: Aidan Hogg
    role: Senior Lecturer in Signal Processing and VIABAL co-lead
    image: aidan_pic.jpg
    content: about_aidan.md
    links:
      - name: Email
        icon: envelope
        url: mailto:a.hogg@qmul.ac.uk
      - name: Website
        icon: globe
        url: https://aidanhogg.uk/
      - name: Google Scholar
        icon: google-scholar
        url: https://scholar.google.com/citations?user=XrScWlwAAAAJ
      - name: ORCID
        icon: orcid
        url: https://orcid.org/0000-0001-5501-7799
      - name: GitHub
        icon: github
        url: https://github.com/ahogg
      - name: LinkedIn
        icon: linkedin
        url: https://www.linkedin.com/in/aothogg
    image_circular: false # crops the image to make it circular
    more_info: >
      <p>Office ENG-405</p>
  - align: left
    name: Johan Pauwels
    role: Lecturer in Audio Signal Processing and VIABAL co-lead
    image: jpauwels.jpg
    content: about_johan.md
    links:
      - name: Email
        icon: envelope
        url: mailto:j.pauwels@qmul.ac.uk
      - name: QMUL profile
        icon: building-columns
        url: https://www.qmul.ac.uk/eecs/people/profiles/pauwelsjohan.html
      - name: Google Scholar
        icon: google-scholar
        url: https://scholar.google.com/citations?user=2BitekMAAAAJ
      - name: ORCID
        icon: orcid
        url: https://orcid.org/0000-0002-5805-7144
      - name: GitHub
        icon: github
        url: https://github.com/jpauwels
      - name: LinkedIn
        icon: linkedin
        url: https://www.linkedin.com/in/johan-pauwels
    image_circular: false # crops the image to make it circular
    more_info: >
      <p>Office ENG-E108</p>
  - align: right
    name: Rashad Al-Dahiri
    role: PhD student
    image: ral-dahiri.png
    content: about_rashad.md
    image_circular: false # crops the image to make it circular
---

<!-- shown below the profiles (see _layouts/profiles.liquid) -->

## Doctoral research

<div class="vb-doctoral">
  <img src="/assets/img/ear_mesh_featured.jpg" alt="A measured ear shape next to a fitted ear mesh, coloured by fitting error" loading="lazy">
  <div>
    <h3>Spatial hearing support for people with hearing loss</h3>
    <p class="vb-doctoral-who">Rashad Al-Dahiri, PhD student · supervised by Aidan Hogg</p>
    <p><strong>How can we help people with hearing loss tell where a sound is coming from?</strong> The shape of the outer ear filters sound differently for each direction, and these cues are easily lost with hearing aids. Rashad generates synthetic ear shapes, simulates how each one filters sound, and studies how ear shape relates to spatial hearing, with the aim of finding shapes that could make sounds easier to locate and separate.</p>
    <p>His PhD is closely linked to the <a href="https://aidanhogg.uk/spatial-hearing/">Spatial Hearing Augmentation</a> project.</p>
  </div>
</div>

## Selected student projects

<p class="vb-student-intro">A selection of undergraduate and master's research projects supervised by VIABAL academics across spatial audio, acoustics, signal processing and auditory perception.</p>

<div class="vb-student-list">
{%- for group in site.data.student_projects -%}
{%- assign shown = group.projects | where: "visible", true -%}
{%- if shown.size > 0 -%}
<details class="vb-student-year"{% if forloop.first %} open{% endif %}><summary>{{ group.year }}</summary><ul class="vb-student-projects">
{%- for p in shown -%}
<li><span class="vb-student-name">{{ p.name }}</span> <span class="vb-student-programme">· {{ p.programme }}</span><span class="vb-student-title">{{ p.title }}</span>
{%- if p.code or p.demo or p.paper -%}<span class="vb-student-links">{% if p.paper %}<a href="{{ p.paper }}">Paper</a>{% endif %}{% if p.code %}<a href="{{ p.code }}">Code</a>{% endif %}{% if p.demo %}<a href="{{ p.demo }}">Demo</a>{% endif %}</span>{%- endif -%}
</li>
{%- endfor -%}
</ul></details>
{%- endif -%}
{%- endfor -%}
</div>

<p class="vb-people-footer">VIABAL is part of the Centre for Digital Music (C4DM) in the School of Electronic Engineering and Computer Science, Queen Mary University of London, London E1 4NS. Interested in working with us? See <a href="/join/">Join us</a>.</p>
