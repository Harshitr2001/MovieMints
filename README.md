# MovieMints

A Bollywood movie review app. Visitors browse movies and series with their cast and trailers, members rate
and review them, and an admin manages the catalogue.

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.19+-5FA04E?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)

![Home page](screenshots/home.jpg)

## Features

**Visitors**

- See the latest uploads in a slideshow, and the most reviewed films, web series and TV series
- Search movies by title
- Open a movie for its trailer, story, cast, crew, average rating, reviews and related movies
- Open the profile of an actor, writer or director

**Members**

- Sign up with a code sent by email, sign in and reset a forgotten password
- Rate a movie from 1 to 10 and write a review, once per movie
- Find, edit and delete their own review

**Admin**

- See the total uploads, reviews and users, the recent uploads and the most rated movies
- Add, edit, search and delete movies, with a poster, trailer, tags, genres, director, writers and cast
- Keep a movie private until it is ready
- Add, edit, search and delete actor profiles

## Screenshots

| Movie page | Rating a movie |
| --- | --- |
| ![Movie page](screenshots/movie.jpg) | ![Rating a movie](screenshots/rate.jpg) |

| Reviews | Admin: dashboard |
| --- | --- |
| ![Reviews](screenshots/reviews.jpg) | ![Dashboard](screenshots/admin-dashboard.jpg) |

| Admin: edit a movie | Admin: actors |
| --- | --- |
| ![Edit a movie](screenshots/admin-edit-movie.jpg) | ![Actors](screenshots/admin-actors.jpg) |

| Home on a phone | Movie on a phone | Dashboard on a phone |
| --- | --- | --- |
| ![Home on a phone](screenshots/mobile-home.jpg) | ![Movie on a phone](screenshots/mobile-movie.jpg) | ![Dashboard on a phone](screenshots/mobile-admin.jpg) |

The movie titles, cast and crew credits and release dates are real and belong to their owners.
They were checked on Wikipedia and Wikidata. The storylines, artwork, trailers, reviews and ratings
are demo content: every trailer is the same placeholder clip, and the repository holds no official
posters or photos. This project is not affiliated with the films or the people in them.

## Tech stack

- **Web app:** React 19, Vite, Tailwind CSS, Redux Toolkit with RTK Query, React Router
- **API:** Node.js, Express 5, Mongoose, express-validator, JSON Web Tokens
- **Services:** Cloudinary for uploads, Gmail through Nodemailer for email

## Run it locally

You need Node.js 20.19 or newer, and MongoDB running on `127.0.0.1:27017`. No Cloudinary or email account is
needed: without their keys, uploads are saved in `backend/uploads` and emails are printed in the API console.

**1. Get the code**

```bash
git clone https://github.com/Harshitr2001/MovieMints.git
cd MovieMints
```

**2. Start the API**

```bash
cd backend
npm install
cp .env.example .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # paste as JWT_SECRET in .env
npm run seed      # demo data, replaces everything in the local moviemints database
npm run dev       # http://localhost:4161
```

**3. Start the web app** in a second terminal, from the `MovieMints` folder

```bash
cd frontend
npm install
npm run dev       # http://localhost:4162
```

**4. Open http://localhost:4162** and log in. The password of every demo account is `MovieMints@123`.

| Email | What it shows |
| --- | --- |
| `admin@moviemints.test` | The admin |
| `member@moviemints.test` | A member with one review |
| `new@moviemints.test` | A member who still has to verify the email. Ask for a new code and read it in the API console |

The seed refuses to run unless `NODE_ENV=development`, uploads are local and the database is the local
`moviemints`.

### Optional: real pictures from TMDB

The seed can show real movie pictures and photos of people from [TMDB](https://www.themoviedb.org).

1. Create a free TMDB account and ask for a key at https://www.themoviedb.org/settings/api. The free key is for
   non-commercial use.
2. Put the API key or the API Read Access Token in `backend/.env` as `TMDB_API_KEY`.
3. Run `npm run seed` again. It prints one line that says which pictures were used.

Only the addresses of the pictures are saved, and the browser loads them from TMDB. A title or person without a
match keeps the original artwork or initials, and so does everything when there is no key or TMDB does not answer.
TMDB does not allow its data to be kept for more than six months, so run the seed again before then. To stop using
TMDB, empty the key and run the seed.

While TMDB pictures are in use, every page shows the credit that TMDB requires. This website uses TMDB and the TMDB
APIs but is not endorsed, certified, or otherwise approved by TMDB.

## Environment variables

`backend/.env`

| Name | Needed | Purpose |
| --- | --- | --- |
| `NODE_ENV` | Local | `development` turns on the local shortcuts. Missing means `production` |
| `PORT` | Optional | API port, 4161 by default |
| `MONGO_URI` | Always | MongoDB address |
| `JWT_SECRET` | Always | Signs login tokens and hashes one-time codes, at least 32 characters |
| `FRONTEND_URL` | Always | Web app address, for email links and CORS |
| `SMTP_EMAIL`, `SMTP_PASSWORD` | Production | Gmail sender and its app password |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Production | Posters, trailers and actor pictures |
| `TMDB_API_KEY` | Optional | Real pictures in the demo data, only read by `npm run seed` |

The API stops at startup with a clear message when a required value is missing.

`frontend/.env` is optional locally

| Name | Needed | Purpose |
| --- | --- | --- |
| `API_PROXY_TARGET` | Optional | Where the development server finds the API, `http://localhost:4161` by default |
| `VITE_API_URL` | Hosted builds | Full API address ending in `/api`, read by `npm run build` |

## Project layout

```text
backend/
  index.js           starts the API
  src/config.js      reads and checks the environment
  src/routes/        addresses, access rules and validation
  src/controllers/   what each request does
  src/services/      ratings, one-time codes, uploads and email
  src/models/        User, Actor, Movie, Review and OneTimeToken
  seed/              demo data, original artwork and a placeholder trailer
  test/              API tests
frontend/src/
  api/               one file of calls per area, on one shared client
  store/             Redux store with the session, notifications and cached answers
  pages/             one file per page, grouped into auth and admin
  components/        shared parts, with the admin parts in their own folder
```

## Rules the API enforces

- Every catalogue change and admin page needs an admin login, checked on the server.
- A review can only be changed or deleted by its owner, and a unique index allows one per member and movie.
- Private movies, their reviews and their search results are visible to admins only.
- Codes and reset links are stored as hashes and expire after an hour. Five wrong codes lock verification for
  up to an hour, and sign-in, codes and reset links are also limited per network address.
- Login tokens last seven days. Resetting a password ends every earlier session.
- Uploads are checked by content and size: JPG, PNG or WebP up to 5 MB, MP4 or WebM up to 100 MB.

The API cannot create an admin. After signing up, set `role` to `admin` on that user in the database.

## Commands

| Folder | Command | What it does |
| --- | --- | --- |
| `backend` | `npm run dev` | Starts the API and restarts it on changes |
| `backend` | `npm start` | Starts the API |
| `backend` | `npm run seed` | Replaces the local data with demo data |
| `backend` | `npm test` | Tests login, codes, admin access, uploads, reviews and TMDB pictures in `moviemints_test` |
| `backend` | `npm run lint` | Lints the API |
| `frontend` | `npm run dev` | Starts the web app |
| `frontend` | `npm run build` | Builds the web app into `build` |
| `frontend` | `npm run preview` | Serves the build on port 4162 |
| `frontend` | `npm run lint` | Lints the web app |

## Known limits

- The trailer of a movie cannot be replaced after the movie is added.
- A trailer that is uploaded without saving the movie stays in storage.
- An actor who is listed in a movie cannot be deleted until they are removed from it.
- Attempts per network address are counted in memory, so the limit is per API process.
- The web app has no automated tests.
