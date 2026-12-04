select lesson.id, 'lesson' as kind, lesson.title,
       lesson.starts_at, lesson.ends_at, lesson.location
from profiles as profile
join lessons as lesson on lesson.group_id = profile.group_id
where profile.id = $1::uuid
  and lesson.starts_at < $3::timestamptz
  and lesson.ends_at > $2::timestamptz

union all

select item.id, item.kind, item.title, item.starts_at, item.ends_at, item.location
from personal_items as item
where item.profile_id = $1::uuid
  and item.kind = 'event'
  and item.starts_at < $3::timestamptz
  and item.ends_at > $2::timestamptz

order by starts_at, id;