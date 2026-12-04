begin;

insert into study_groups (id, code)
values ('00000000-0000-4000-8000-000000000001', 'ИС-23');

insert into profiles (id, display_name, group_id)
values ('00000000-0000-4000-8000-000000000002', 'Алексей',
        '00000000-0000-4000-8000-000000000001');

insert into lessons (group_id, title, starts_at, ends_at, location)
select id, 'Математический анализ',
       '2026-12-04T09:00:00+03:00'::timestamptz, '2026-12-04T10:30:00+03:00'::timestamptz, 'Ауд. 304'
from study_groups where code = 'ИС-23';

insert into lessons (group_id, title, starts_at, ends_at, location)
select id, 'Дискретная математика',
       '2026-12-04T13:00:00+03:00'::timestamptz, '2026-12-04T14:30:00+03:00'::timestamptz, 'Ауд. 210'
from study_groups where code = 'ИС-23';

insert into personal_items (profile_id, kind, title, starts_at, ends_at, location)
values ('00000000-0000-4000-8000-000000000002', 'event', 'Созвон по проекту',
        '2026-12-04T11:00:00+03:00'::timestamptz, '2026-12-04T12:00:00+03:00'::timestamptz, 'Онлайн');

commit;