alter table public.editorial_notifications
  drop constraint if exists editorial_notifications_kind_check;

alter table public.editorial_notifications
  add constraint editorial_notifications_kind_check
  check (kind in ('review_requested', 'story_published', 'changes_requested', 'article_comment'));

create or replace function public.notify_article_author_of_comment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  article_author uuid;
  article_headline text;
begin
  if auth.uid() is null or new.user_id <> auth.uid() then
    return new;
  end if;

  select article.created_by, article.headline
    into article_author, article_headline
  from public.gazette_articles as article
  where article.id = new.article_id;

  if article_author is null or article_author = new.user_id then
    return new;
  end if;

  insert into public.editorial_notifications (
    recipient_user_id,
    article_id,
    kind,
    title,
    message,
    action_url
  ) values (
    article_author,
    new.article_id,
    'article_comment',
    'New comment on your story',
    'Someone commented on “' || coalesce(article_headline, 'your story') || '”.',
    '/gazette/' || (select article.slug from public.gazette_articles as article where article.id = new.article_id) || '#article-comments'
  );

  return new;
end;
$$;

revoke all on function public.notify_article_author_of_comment() from public, anon, authenticated;

drop trigger if exists gazette_comment_author_notification on public.gazette_comments;
create trigger gazette_comment_author_notification
  after insert on public.gazette_comments
  for each row execute function public.notify_article_author_of_comment();
