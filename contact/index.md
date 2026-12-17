---
layout: page
title: Contact
description: Email, faculty, ORCID, Scopus, Google Scholar, and GitHub for Thanh-Sach Le at Ho Chi Minh City University of Technology.
---
{% assign profile = site.data.profile %}
<dl class="contact-list">
  <div>
    <dt>Email</dt>
    <dd><a href="mailto:{{ profile.email }}">{{ profile.email }}</a></dd>
  </div>
  <div>
    <dt>Faculty</dt>
    <dd><a href="{{ profile.faculty_url }}">{{ profile.faculty }}</a></dd>
  </div>
  <div>
    <dt>University</dt>
    <dd>{{ profile.university }}<br>{{ profile.system }}</dd>
  </div>
  <div>
    <dt>ORCID</dt>
    <dd><a href="{{ profile.orcid_url }}" rel="me">{{ profile.orcid }}</a></dd>
  </div>
  <div>
    <dt>Scopus</dt>
    <dd><a href="{{ profile.scopus_url }}" rel="me">{{ profile.scopus }}</a></dd>
  </div>
  <div>
    <dt>Google Scholar</dt>
    <dd><a href="{{ profile.scholar_url }}" rel="me">{{ profile.scholar }}</a></dd>
  </div>
  <div>
    <dt>GitHub</dt>
    <dd><a href="{{ profile.github_url }}" rel="me">{{ profile.github }}</a></dd>
  </div>
</dl>
