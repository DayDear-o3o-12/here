begin;

create table study_groups (
    id uuid primary key default gen_random_uuid(),
    code text not null unique check (btrim(code) <> '')
);

create table profiles (
    id uuid primary key default gen_random_uuid(),
    display_name text not null check (btrim(display_name) <> ''),
    group_id uuid references study_groups (id)
);

create table lessons (
    id uuid primary key default gen_random_uuid(),
    group_id uuid not null references study_groups (id),
    title text not null check (btrim(title) <> ''),
    starts_at timestamptz not null,
    ends_at timestamptz not null,
    location text,
    constraint lesson_time_order check (starts_at < ends_at)
);

create table personal_items (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null references profiles (id),
    kind text not null check (kind in ('event', 'task')),
    title text not null check (btrim(title) <> ''),
    starts_at timestamptz,
    ends_at timestamptz,
    location text,
    completed boolean not null default false,
    constraint personal_item_time check (
        (starts_at is not null and ends_at is not null and starts_at < ends_at)
        or (kind = 'task' and starts_at is null and ends_at is null)
    ),
    constraint only_tasks_can_be_completed check (kind = 'task' or not completed)
);

create index profiles_group_idx on profiles (group_id);
create index lessons_group_start_idx on lessons (group_id, starts_at);
create index personal_items_owner_start_idx on personal_items (profile_id, starts_at);

commit;