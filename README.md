# Thanh-Sach Le

Academic homepage for Thanh-Sach Le (Lê Thành Sách), published with GitHub Pages at <https://ltsach.github.io/>.

The site is a Jekyll project. GitHub Pages builds it from the repository root. Do not add a `.nojekyll` file; that file disables the build.

Shared facts live in `_data/`. Pages in `about/`, `research/`, `publications/`, `teaching/`, and `contact/` use the layouts in `_layouts/`.

## Preview locally

From this directory, with Ruby 3.3 (`brew install ruby@3.3`). Ruby 4 currently fails to compile a Jekyll dependency on macOS.

```bash
bundle install
bundle exec jekyll serve
```

Open <http://127.0.0.1:4000/>.

`baseurl` in `_config.yml` is empty because this is a user site (`LTSACH.github.io`). Internal links use `relative_url`, so a project site can set `baseurl` to the repository name, for example `/repository-name`, without rewriting pages.

## Deploy

1. Create an empty public repository named exactly `LTSACH.github.io`.
2. Push the `main` branch.
3. In Settings → Pages, publish from branch `main` and folder `/`.

The CO3133 course site stays in its own repository: <https://ltsach.github.io/co3133/>. Do not copy that site into this one.

## Add a publication

Edit `_data/publications.yml`. Copy an existing entry and set only the fields you have:

- `id`: a unique slug
- `title`, `authors` (`name`, and `self: true` for Thanh-Sach Le)
- `year`, `order` (two digits; `01` is shown first)
- `type`: `journal` or `conference`
- `venue`
- `doi` and/or `url` when a real link exists
- `url_label` when the link is not the paper itself
- `code` or `project` when those links exist
- `selected: true` to show it on the homepage

The publications page lists every entry, newest order first. Type and year filters read `type` and `year`. Do not invent a DOI, page range, or author.

## Add a research area

1. Add an entry to `_data/research.yml` with `id`, `title`, `url`, `summary`, `description`, `topics`, `projects`, and `publications` (ids from the publication file).
2. Set `highlight: true` to show the area on the homepage. Keep the homepage to four highlights.
3. Create `research/<id>/index.md`:

```yaml
---
layout: area
title: Area title
area: <id>
description: Short meta description.
---
```

Leave `projects` empty until there is a real project. An entry looks like:

```yaml
projects:
  - title: Project name
    url: https://example.org/project
    summary: One sentence.
```

## Add a course

Add an entry to `_data/courses.yml`:

```yaml
- code: CO0000
  title: English name
  title_vi: Tên tiếng Việt
  description: Optional. Omit if you do not have a real description.
  url: https://example.org/course
  semesters: []
  resources: []
```

Set `path` to the course page, for example `/teaching/co0000/`, and add `teaching/co0000/index.md` with `layout: course` and `code: CO0000`. Use `url` only for a site that already exists outside this repository. The course page tells visitors that the syllabus and materials will be published later.

## Add a semester

Under that course:

```yaml
semesters:
  - term: 2026-2027
    url: /teaching/co3133/2026-2027/
resources:
  - label: Syllabus
    url: /teaching/co3133/2026-2027/syllabus.pdf
```

Create the folder and files only when the material exists. External URLs are also accepted.
