---
layout: page
title: Join us
permalink: /join/
description: PhD study, postdoctoral research and fellowships, and collaborations with VIABAL
nav: true
nav_order: 7
---

Interested in spatial audio, acoustics or hearing technology? We are always happy to hear from people who would like to work with us, whether you are thinking about a PhD, a postdoctoral position or fellowship, or a collaboration. Tell us what you would like to investigate and how it connects with our work.

## Current opportunities

{% comment %}
Filled automatically from news items with an `expires` date (their closing date) that has not yet passed.
The script below also removes any that close between rebuilds of the site.
{% endcomment %}
{% assign today = site.time | date: '%Y%m%d' | plus: 0 %}
{% assign openings = '' | split: '' %}
{% assign sorted_news = site.news | sort: 'date' | reverse %}
{% for item in sorted_news %}
{% if item.expires %}
{% assign expires = item.expires | date: '%Y%m%d' | plus: 0 %}
{% if expires >= today %}{% assign openings = openings | push: item %}{% endif %}
{% endif %}
{% endfor %}

<ul class="vb-openings" id="vb-openings">
  {% for item in openings %}
    <li data-expires="{{ item.expires | date: '%Y-%m-%d' }}">
      <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
      <span class="vb-openings-date">Closes {{ item.expires | date: '%-d %B %Y' }}</span>
    </li>
  {% endfor %}
</ul>
<p id="vb-no-openings" {% if openings.size > 0 %}hidden{% endif %}>There are no open positions at the moment, but we are always glad to hear from you. New vacancies are announced in our <a href="/news/">news</a>.</p>

<script>
  (function () {
    var today = new Date().toISOString().slice(0, 10);
    var list = document.getElementById("vb-openings");
    Array.prototype.slice.call(list.children).forEach(function (li) {
      if (li.getAttribute("data-expires") < today) li.remove();
    });
    if (!list.children.length) document.getElementById("vb-no-openings").hidden = false;
  })();
</script>

## PhD study

Please send a short description of your research interests, a CV and any funding route or intended start date you have in mind. If one of our [projects](/projects/) caught your attention, tell us which one and why. Queen Mary's School of Electronic Engineering and Computer Science explains the application process in [How to apply for a PhD](https://www.qmul.ac.uk/eecs/phd/how-to-apply/).

## Postdoctoral researchers and fellowships

If you are considering a fellowship, please include the scheme, its deadline and a brief outline of the research you would like to pursue with us.

## Collaborations and joint funding

We welcome academic and industry collaborations, including working together on grant applications and other funding bids. Tell us about the problem you are working on, the listening environment or application, and where you think our expertise could help.

## Get in touch

Email Aidan Hogg at [a.hogg@qmul.ac.uk](mailto:a.hogg@qmul.ac.uk). You can find out more about us on the [People](/people/) page.

## The wider community

We help run [SIG-SAIA](/sig-saia/), the Special Interest Group in Spatial Acoustics and Immersive Audio. Its meet-ups and mailing list bring together researchers and industry from across the UK, and it shares jobs from the wider community as well as our own.
