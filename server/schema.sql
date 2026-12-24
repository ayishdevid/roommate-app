CREATE TABLE roommates (
  id      INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name    TEXT NOT NULL,
  clean   INTEGER NOT NULL CHECK (clean BETWEEN 1 AND 5),
  sleep   TEXT NOT NULL CHECK (sleep IN ('early', 'late')),
  smoking BOOLEAN NOT NULL
);
