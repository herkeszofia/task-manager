# Todo App

Egyszerű Todo alkalmazás FastAPI backenddel, MySQL adatbázissal és Docker támogatással.

## Technológiák

- FastAPI
- MySQL
- SQLAlchemy
- Docker
- HTML
- CSS
- JavaScript
- Pytest

# Projekt indítása

## 1. Backend + adatbázis indítása Dockerrel

A backend mappában:

pip install -r requirements.txt

docker compose up --build

A backend elérhető:

http://localhost:8000

Swagger dokumentáció:

http://localhost:8000/docs

## 2. Frontend indítása

Nyisd meg a frontend mappában az `index.html` fájlt böngészőben.

# API Endpointok

## GET /tasks/

Összes feladat lekérése

## POST /tasks/

Új feladat létrehozása

## PUT /tasks/{id}

Feladat státuszának módosítása

## DELETE /tasks/{id}

Feladat törlése

# Adatbázis

A rendszer MySQL adatbázist használ (todo_app).

Tábla: tasks

| Mező        | Típus        | Leírás                                  |
| ----------- | ------------ | --------------------------------------- |
| id          | int          | elsődleges kulcs, automatikus növekszik |
| title       | varchar(255) | feladat címe                            |
| description | text         | feladat leírása                         |
| status      | varchar(50)  | feladat állapota                        |


# Tesztek futtatása

A backend mappában:

pytest

Sikeres futás esetén minden teszt lefut (2 passed).


# Státuszok

- pending (Függőben)
- in_progress (Folyamatban)
- done (Kész)

# Reszponzív kliens oldal

A kliensoldal reszponzív, a különböző képernyőméreteken (mobil, tablet, desktop) tesztelve Chrome DevTools eszközzel.

# Megjegyzések

- A projekt Docker Compose segítségével fut
- A backend automatikusan kapcsolódik a MySQL adatbázishoz
- SQLAlchemy ORM-et használ az adatkezeléshez