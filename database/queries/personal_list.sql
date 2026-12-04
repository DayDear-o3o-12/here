select id, kind, title, starts_at, ends_at, location, completed
from personal_items
where profile_id = $1
order by starts_at nulls last, id;