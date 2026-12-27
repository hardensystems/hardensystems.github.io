---
title: Lucas Harden
layout: default
description: Lucas Harden of Harden Systems. Shop the Amazon products from the videos, then browse content, fitness, and systems.
---
<div class="shop-header">
  <p class="eyebrow">Lucas Harden</p>
  <h1 class="page-title">The product list from the videos</h1>
  <p class="page-sub">My gift is administration. I build systems, unlock value, and share solutions.</p>
  <div class="social-row">
    <a href="https://youtube.com/@hardensystems" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
    <a href="https://facebook.com/hardensystems" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa-brands fa-facebook"></i></a>
    <a href="https://tiktok.com/@hardensystems" target="_blank" rel="noopener" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a>
    <a href="https://instagram.com/hardensystems" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
    <a href="https://x.com/hardensystems" target="_blank" rel="noopener" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
    <a href="https://pinterest.com/hardensystems" target="_blank" rel="noopener" aria-label="Pinterest"><i class="fa-brands fa-pinterest"></i></a>
    <a href="https://linkedin.com/in/hardensystems" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>
  </div>
</div>

{% include amazon-disclosure.html %}
<a class="btn btn-store" href="{{ site.data.storefront.link }}" target="_blank" rel="noopener noreferrer sponsored" data-track-product="Amazon Storefront" data-track-section="lucas-hero" data-track-url="{{ site.data.storefront.link | escape }}">Open the full Amazon Storefront</a>

<section class="hub-section" aria-labelledby="lucas-products-heading">
  <div class="section-head">
    <h2 id="lucas-products-heading">Highlighted products</h2>
    <a class="text-link" href="{{ '/lucas-harden/shop/' | relative_url }}#catalog">Shop page</a>
  </div>
  {% include product-grid.html search_id="lucas" %}
</section>

{% include category-doors.html heading_id="lucas-categories-heading" %}
{% include catalog-browser.html heading_id="lucas-catalog-heading" %}

<section class="hub-section hub-secondary" aria-labelledby="lucas-offers-heading">
  <div class="section-head">
    <h2 id="lucas-offers-heading">More from Harden Systems</h2>
  </div>
  {% include secondary-offers.html %}
</section>

<section class="hub-section" aria-labelledby="lucas-content-heading">
  <div class="section-head">
    <h2 id="lucas-content-heading">Latest content</h2>
    <a class="text-link" href="{{ '/lucas-harden/content/' | relative_url }}">All topics</a>
  </div>
  {% include latest-guides.html limit=6 %}
</section>

<section class="hub-section">
  {% include creators.html %}
</section>
