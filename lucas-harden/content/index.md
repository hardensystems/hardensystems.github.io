---
title: Content
layout: default
permalink: /lucas-harden/content/
description: "Harden Systems content filed by topic: DIY, recipes, fitness, finance, reviews, and tech tips."
---
<h1 class="page-title">Content</h1>
<p class="page-sub">Everything filed by topic.</p>

<div class="doors">
  <a class="door" href="{{ '/lucas-harden/content/topics/diy/' | relative_url }}">
    <h3>DIY & Home Repair</h3>
  </a>
  <a class="door" href="{{ '/lucas-harden/content/topics/recipes/' | relative_url }}">
    <h3>Homemade Recipes</h3>
  </a>
  <a class="door" href="{{ '/lucas-harden/content/topics/fitness/' | relative_url }}">
    <h3>Fitness</h3>
  </a>
  <a class="door" href="{{ '/lucas-harden/content/topics/finance/' | relative_url }}">
    <h3>Finance</h3>
  </a>
  <a class="door" href="{{ '/lucas-harden/content/topics/review/' | relative_url }}">
    <h3>Reviews</h3>
  </a>
  <a class="door" href="{{ '/lucas-harden/content/topics/tech-tips/' | relative_url }}">
    <h3>Tech Tips</h3>
  </a>
</div>

<div class="divider">
  <div class="tick"></div>
  <h2>All content</h2>
  <div class="rule"></div>
</div>

<div class="content-filters" data-content-filters role="group" aria-label="Filter content">
  <button class="content-filter is-active" type="button" data-content-filter="all" aria-pressed="true">All</button>
  <button class="content-filter" type="button" data-content-filter="videos" aria-pressed="false">Videos</button>
  <button class="content-filter" type="button" data-content-filter="articles" aria-pressed="false">Articles</button>
</div>

<div class="latest-list" data-content-list>
  {% assign items = site.content | sort: "date" | reverse %}
  {% for item in items %}
  {% assign content_kind = "article" %}
  {% if item.video_id or item.platform == "YouTube" or item.platform == "TikTok" %}{% assign content_kind = "video" %}{% endif %}
  {% if item.external_url contains "youtube.com" or item.external_url contains "youtu.be" or item.external_url contains "tiktok.com" %}{% assign content_kind = "video" %}{% endif %}
  <a class="latest-item" data-content-kind="{{ content_kind }}" href="{% if item.external_url %}{{ item.external_url }}{% else %}{{ item.url | relative_url }}{% endif %}"{% if item.external_url %} target="_blank" rel="noopener"{% endif %}>
    {% if forloop.index <= 4 %}
    {% include content-thumb.html item=item eager=true %}
    {% else %}
    {% include content-thumb.html item=item %}
    {% endif %}
    <div class="latest-text">
      <span class="title">{{ item.title }}</span>
      <span class="tag">{% if item.tags %}{{ item.tags | join: ", " }}{% endif %}</span>
    </div>
  </a>
  {% endfor %}
  {% if items.size == 0 %}
  <p class="empty-note">New content is on the way.</p>
  {% endif %}
</div>
