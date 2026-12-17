---
layout: page
title: Research
wide: true
description: Research areas of Thanh-Sach Le, including computer vision, medical image analysis, multimodal AI, and video analytics.
lede: Image processing, computer vision, machine learning, and deep learning, with applications in medical imaging, security and surveillance, and intelligent transportation systems.
---
<div class="cards">
  {% for area in site.data.research %}
    <article class="card">
      <h2><a href="{{ area.url | relative_url }}">{{ area.title }}</a></h2>
      <p>{{ area.summary }}</p>
    </article>
  {% endfor %}
</div>
