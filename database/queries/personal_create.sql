insert into personal_items (profile_id, kind, title, starts_at, ends_at, location)
values ($1, $2, $3, $4, $5, $6)
returning id, kind, title, starts_at, ends_at, location, completed;