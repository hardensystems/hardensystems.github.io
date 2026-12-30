---
title: Shop
layout: default
permalink: /lucas-harden/shop/
description: Amazon products, the Harden Systems storefront, and other recommendations from Lucas Harden.
---
<h1 class="page-title">Shop</h1>
<p class="page-sub">Highlighted gear up top, then the full catalog of 1,445 products with photos and live search.</p>
{% include amazon-disclosure.html %}

<div class="social-row">
  <a href="https://youtube.com/@hardensystems" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
  <a href="https://facebook.com/hardensystems" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>
  <a href="https://tiktok.com/@hardensystems" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
  <a href="https://instagram.com/hardensystems" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
  <a href="https://x.com/hardensystems" target="_blank" rel="noopener" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
  <a href="https://pinterest.com/hardensystems" target="_blank" rel="noopener" aria-label="Pinterest"><i class="fa-brands fa-pinterest"></i></a>
  <a href="https://linkedin.com/in/hardensystems" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
</div>

<div class="section-head">
  <h2>Highlighted products</h2>
  <a class="text-link" href="{{ site.data.storefront.link }}" target="_blank" rel="noopener noreferrer sponsored" data-track-product="Amazon Storefront" data-track-section="shop-heading" data-track-url="{{ site.data.storefront.link | escape }}">Full storefront</a>
</div>
{% include product-grid.html search_id="shop" %}

{% include category-doors.html heading_id="shop-categories-heading" %}
{% include catalog-browser.html heading_id="shop-catalog-heading" %}

<div class="section-head" style="margin-top:36px">
  <h2>Other recommendations</h2>
</div>
<div class="shop-grid">
  {% assign shop_items = site.shop | sort: "order" %}
  {% for item in shop_items %}
  {% unless item.link contains "a.co/d/0aMQtNqx" %}
  {% assign item_href = item.link %}
  {% unless item.link contains "http" %}{% assign item_href = item.link | relative_url %}{% endunless %}
  <a class="shop-card" href="{{ item_href }}"{% if item.link contains "http" %} target="_blank" rel="noopener noreferrer{% if item.link contains 'amazon.' or item.link contains 'amzn.to' or item.link contains 'a.co/' %}{% unless item.link contains 'B0H3F2VDJC' %} sponsored{% endunless %}{% endif %}"{% endif %} data-track-product="{{ item.title | escape }}" data-track-section="shop-other" data-track-url="{% if item.link contains 'http' %}{{ item.link | escape }}{% else %}{{ item_href | absolute_url }}{% endif %}">
    <div class="shop-card-img"><img src="{{ item.logo | relative_url }}" alt="{{ item.title }}" width="480" height="480" loading="lazy" decoding="async"></div>
    <div class="shop-card-title">{{ item.title }}</div>
    <div class="shop-card-sub">{{ item.description }}</div>
  </a>
  {% endunless %}
  {% endfor %}
</div>

<div class="divider">
  <h2>Looking for something else?</h2>
  <div class="rule"></div>
</div>
<div class="doors">
  <a class="door" href="{{ '/lucas-harden/content/' | relative_url }}">
    <h3>Content</h3>
    <span class="sub">DIY, recipes, fitness, finance</span>
  </a>
</div>
