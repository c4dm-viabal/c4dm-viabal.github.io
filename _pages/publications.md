---
layout: page
permalink: /publications/
title: Publications
description: Publications from VIABAL, newest first. Use the filters to find papers by year, type, venue or author.
nav: true
nav_order: 4
---

<!-- _pages/publications.md -->

<!-- Filters: year / type / venue / author, plus search -->

{% include pub_filters.liquid %}

<div class="publications">

{% bibliography --group_by none %}

</div>

<p class="vb-cites-note" id="vb-cites-note" hidden>Citation counts from <a href="https://openalex.org/">OpenAlex</a>, an open index of research papers. They are usually lower than Google Scholar's.</p>

<script src="{{ '/assets/js/citations.js' | relative_url | bust_file_cache }}" defer></script>
