CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE ensayos (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    campaign VARCHAR(255) NOT NULL,
    region VARCHAR(255) NOT NULL,
    country VARCHAR(255) NOT NULL,
    crop VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL
);

CREATE TABLE tratamientos (
    id SERIAL PRIMARY KEY,
    ensayo_id INTEGER REFERENCES ensayos(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    dose VARCHAR(255) NOT NULL,
    application_moment VARCHAR(255) NOT NULL
);
