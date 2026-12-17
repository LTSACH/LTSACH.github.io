---
layout: page
title: About
description: Biography, education, and academic roles of Thanh-Sach Le, lecturer at Ho Chi Minh City University of Technology.
---
{% for paragraph in site.data.profile.bio %}
{{ paragraph }}

{% endfor %}

## Education

{% include education.html %}

## Academic positions

<ul class="plain">
  {% for position in site.data.profile.positions %}
    <li><strong>{{ position.title }}</strong>, {{ position.unit }}</li>
  {% endfor %}
</ul>

## Leadership

<ul class="plain">
  {% for role in site.data.profile.leadership %}
    <li>
      <strong>{{ role.en }}</strong>
      <span lang="vi">{{ role.vi }}</span>
      {% if role.unit %}<span class="muted">{{ role.unit }}</span>{% endif %}
    </li>
  {% endfor %}
</ul>

## Research interests

<ul class="plain">
  {% for area in site.data.research %}
    <li><a href="{{ area.url | relative_url }}">{{ area.title }}</a>. {{ area.summary }}</li>
  {% endfor %}
</ul>
