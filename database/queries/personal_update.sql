update personal_items
set title = $3,
    starts_at = $4,
    ends_at = $5,
    location = $6,
    completed = $7
where profile_id = $1 and id = $2
returning id, kind, title, starts_at, ends_at, location, completed;