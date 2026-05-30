# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

OctoFit Tracker is a full-stack fitness tracking app built as part of a GitHub Skills learning exercise ("Build Applications with GitHub Copilot Agent Mode"). It uses Django REST Framework + MongoDB on the backend and React on the frontend, designed to run in GitHub Codespaces.

## Commands

### Backend (Django)
```bash
cd octofit-tracker/backend
pip install -r requirements.txt
python manage.py migrate
python manage.py populate_db          # seed DB with superhero test data
python manage.py runserver 0.0.0.0:8000
```

### Frontend (React)
```bash
cd octofit-tracker/frontend
npm install
npm start                             # dev server on port 3000
npm run build
```

### Tests
```bash
# Backend
cd octofit-tracker/backend
python manage.py test

# Frontend
cd octofit-tracker/frontend
npm test
```

## Architecture

### Stack
- **Frontend**: React 19 + React Router + Bootstrap 5
- **Backend**: Django 4.1 + Django REST Framework + Djongo (MongoDB ORM adapter)
- **Database**: MongoDB 6.0 (`octofit_db` at `mongodb://localhost:27017`)

### Backend structure (`octofit-tracker/backend/octofit_tracker/`)
- `models.py` — `OctoFitUser`, `Team`, `Activity`, `Leaderboard`, `Workout`
- `serializers.py` — DRF serializers for each model
- `views.py` — ModelViewSets wired via `DefaultRouter` in `urls.py`
- `management/commands/populate_db.py` — seed command (10 superheroes across Team Marvel / Team DC)

API base: `http://localhost:8000/api/` with routes `/users/`, `/teams/`, `/activities/`, `/leaderboard/`, `/workouts/`

### Frontend structure (`octofit-tracker/frontend/src/`)
- `App.js` — router root with navbar + `<Route>` per resource
- One component per resource (`Users.js`, `Teams.js`, `Activities.js`, `Leaderboard.js`, `Workouts.js`) — each fetches from the Django API and renders a Bootstrap table/card

### Django settings notes
- `CORS_ALLOW_ALL_ORIGINS = True` (dev only)
- `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS` are dynamically extended for the active GitHub Codespace hostname via an env var check

## Dev Environment

The project is optimized for GitHub Codespaces (`.devcontainer/`):
- `post_create.sh` installs MongoDB, Python venv, and npm deps
- `post_start.sh` starts MongoDB and sets forwarded port visibility
- Ports forwarded: 3000 (React), 8000 (Django), 27017 (MongoDB)
