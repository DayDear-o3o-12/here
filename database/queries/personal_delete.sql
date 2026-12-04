delete from personal_items
where profile_id = $1 and id = $2
returning id;