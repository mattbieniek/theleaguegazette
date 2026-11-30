export interface ChangelogEntry {
  id: string;
  date: string;
  title: string;
  summary: string;
  changes: string[];
}

export const adminChangelog: ChangelogEntry[] = [
  {
    id: "article-author-comment-notifications",
    date: "2026-11-30",
    title: "Notified writers when a reader comments on their story",
    summary:
      "Admins and Op-Ed writers now receive a private notification when someone comments on a story they wrote.",
    changes: [
      "Added comment alerts to the existing Notifications page and linked each alert to the discussion on the story.",
      "Sent the alert to the story author whether they are an administrator or an Op-Ed contributor.",
      "Avoided sending authors a notification for comments they leave on their own stories.",
    ],
  },
  {
    id: "archive-historical-imports-and-refresh",
    date: "2026-10-29",
    title: "Filled out and refreshed the Archive desk",
    summary:
      "The backend Archive now includes the imported 2022 and 2023 seasons alongside current Sleeper data, with a clearer view of what is available each year.",
    changes: [
      "Added the preserved 2022 and 2023 ESPN seasons with their teams, weeks, matchups, draft picks, and transactions.",
      "Kept the imported seasons read-only and separate from the active Sleeper refresh path.",
      "Restyled the Archive desk with source labels, coverage summaries, season health badges, and responsive cards.",
    ],
  },
  {
    id: "editorial-live-scheduled-grouping",
    date: "2026-10-27",
    title: "Moved live scheduled stories into Published",
    summary:
      "Stories that have already gone live through the scheduler no longer appear in the Scheduled section of the editorial desk.",
    changes: [
      "Kept future scheduled stories in Scheduled while moving already-live scheduled stories into Published.",
      "Updated the Stories page totals, filters, and dashboard counts to use the story's current live status.",
      "Left the original scheduling information intact so automated publication continues to work normally.",
    ],
  },
  {
    id: "supabase-cron-weekly-digest",
    date: "2026-09-23",
    title: "Moved the weekly digest to a more dependable scheduler",
    summary:
      "The Wednesday digest is now scheduled inside Supabase, with a built-in backup check and an independent GitHub fallback if the project scheduler ever needs help.",
    changes: [
      "Added a Supabase Cron primary send at 9:00 a.m. Central during daylight time, followed by a 30-minute recovery check.",
      "Stored the scheduler credential in Supabase Vault and kept the existing GitHub credential available for emergency recovery.",
      "Added visible Supabase Cron run history so administrators can distinguish a scheduled run, a recovery check, and a delivery failure.",
      "Kept the existing edition protection in place so setting up the new scheduler did not resend the completed 2026 Week 2 digest.",
    ],
  },
  {
    id: "homepage-curation-placement-toggles",
    date: "2026-09-17",
    title: "Made homepage story placement easier to manage",
    summary:
      "Homepage Curation now uses clear placement buttons so editors can assign or remove the lead and supporting story slots without a dropdown.",
    changes: [
      "Added one-click buttons for Lead story, Supporting story 1, and Supporting story 2 on every available story.",
      "Added checked active states so each story's current homepage placement is immediately visible.",
      "Made it possible to clear a placement by selecting its active button again, while automatically freeing a slot when another story takes it.",
      "Improved the Top stories preview contrast, spacing, focus states, and responsive layout.",
    ],
  },
  {
    id: "sleeper-sync-missed-week-recovery",
    date: "2026-09-16",
    title: "Made weekly Sleeper updates recover missed results",
    summary:
      "The active season now catches up automatically when a scheduled sync is skipped, so a completed week is not left looking live or missing from the site.",
    changes: [
      "Used Sleeper's last-scored-week signal alongside the displayed week to identify when a matchup week is truly finished.",
      "Added an hourly recovery check that finalizes the prior scored week when the normal Tuesday run does not happen.",
      "Repaired the 2026 Week 1 matchup statuses so completed results now appear in the homepage scoreboard, standings, awards, and Matchups pages.",
      "Kept historical seasons unchanged; the recovery only runs for the configured active season.",
    ],
  },
  {
    id: "weekly-digest-completed-week-and-homepage-lead",
    date: "2026-09-16",
    title: "Made weekly editions and homepage leads easier to manage",
    summary:
      "The weekly digest now labels itself with the latest completed week, and editors can make a story the homepage lead directly from the story editor or curation desk.",
    changes: [
      "Updated digest subjects, preheaders, and in-email headings to use the latest completed matchup week instead of showing 2026 Preseason after games have begun.",
      "Changed the article-editor feature option to make the story the homepage lead automatically when it is published or scheduled.",
      "Automatically replaced the previous homepage lead while keeping supporting-story placements available.",
      "Added a clearer Make lead story action and normalized older homepage placements in Homepage Curation.",
    ],
  },
  {
    id: "article-search-exclusion-and-view-tracking",
    date: "2026-09-03",
    title: "Added search-engine controls and restored article view tracking",
    summary:
      "Administrators can keep a story out of public search-engine results without hiding it from the Gazette, and article views now record correctly in production.",
    changes: [
      "Added an opt-in article-editor setting that asks Google and other public search engines not to index a story while leaving it visible on the site and in digest emails.",
      "Added noindex metadata and removed excluded stories from the sitemap without changing the Gazette’s internal search or story listings.",
      "Applied the missing production view-tracking migration so published-story visits are counted once per browser every 30 minutes.",
    ],
  },
  {
    id: "weekly-digest-schedule-safeguard",
    date: "2026-09-02",
    title: "Added a safeguard for the weekly digest",
    summary:
      "A backup Wednesday check now recovers the digest if GitHub misses the primary scheduled run.",
    changes: [
      "Kept the primary send at the requested 9:00 a.m. Wednesday time.",
      "Added a second Wednesday-morning watchdog that safely confirms or sends the current edition if the primary schedule is missed.",
      "Kept duplicate protection in place so the backup cannot send the same edition twice.",
    ],
  },
  {
    id: "multi-dataset-exports",
    date: "2026-09-01",
    title: "Added multi-dataset export packages",
    summary:
      "The Data Export desk can now combine several datasets and seasons into one Excel, JSON, or CSV package.",
    changes: [
      "Added checkbox selection for multiple datasets and seasons, including the 2022 and 2023 ESPN archives.",
      "Built Excel workbooks with one worksheet per selected dataset.",
      "Built named multi-dataset JSON packages and ZIP downloads containing one CSV per selected dataset.",
      "Kept each dataset subject to the existing 50,000-row safety limit and the same read-only authorization checks.",
    ],
  },
  {
    id: "historical-espn-data-exports",
    date: "2026-09-01",
    title: "Included the ESPN seasons in Data Export",
    summary:
      "The Data Export desk now includes the preserved 2022 and 2023 ESPN archives alongside the Supabase-backed seasons.",
    changes: [
      "Added 2022 and 2023 to the season selector without migrating or duplicating the legacy source files into Supabase.",
      "Mapped historical matchup results into weekly results, final standings, weekly standings, and team-record exports.",
      "Included the legacy draft picks, transactions, transaction assets, and weekly player scores already used by the public archive.",
      "Kept the export columns and read-only access boundary consistent across ESPN and Sleeper seasons.",
    ],
  },
  {
    id: "read-only-data-export-desk",
    date: "2026-09-01",
    title: "Added the read-only Data Export desk",
    summary:
      "Approved accounts can now download curated Gazette and league data in Excel, CSV, or JSON without receiving editorial access.",
    changes: [
      "Added a separate data-reader permission that administrators can grant or revoke from Accounts.",
      "Added the Data Export workspace with season filters and nine approved datasets, including articles, standings, drafts, transactions, and player scores.",
      "Added Excel workbook, CSV, and JSON downloads with a 50,000-row limit and spreadsheet formula-injection protection.",
      "Kept exports read-only by using the signed-in user's authenticated Supabase access and explicit dataset/column allowlists.",
    ],
  },
  {
    id: "preseason-digest-labels",
    date: "2026-09-01",
    title: "Clarified the pre-season weekly digest",
    summary:
      "The next two Wednesday emails will be clearly labeled as 2026 Preseason editions instead of carrying over last season’s Week 17 label.",
    changes: [
      "Changed the digest to use the configured active season instead of the last season with completed matchup results.",
      "Added a clear 2026 Preseason subject and header while the new season has not recorded a completed week.",
      "Allowed both pre-season Wednesday editions to send while still preventing duplicate sends on the same day.",
      "Removed the empty 2026 Matchups preview link from pre-season emails; normal weekly links return once games begin.",
    ],
  },
  {
    id: "projection-editor-visual-refresh",
    date: "2026-09-01",
    title: "Refined the weekly projections workspace",
    summary:
      "The projections editor is now easier to scan and faster to work through when entering scores for a full roster.",
    changes: [
      "Grouped rostered players into compact team sections with each franchise’s colors and a quick progress count.",
      "Added clear expand and collapse controls so administrators can focus on one team or review the full roster at once.",
      "Improved player labels, spacing, focus states, and responsive behavior for narrow screens.",
    ],
  },
  {
    id: "article-reading-insights-eastern-time",
    date: "2026-09-01",
    title: "Added article reading insights and clearer publication times",
    summary:
      "Administrators can now see how many times each published story has been viewed, while publication dates across the site include the exact Eastern Time.",
    changes: [
      "Added private article view tracking that counts a browser’s reading visit once every 30 minutes, avoiding inflated totals from repeated refreshes.",
      "Added view totals to the Editorial Desk and administrator dashboard without exposing current readership numbers publicly.",
      "Updated story timestamps across the Gazette, homepage, search, and related story cards to show the publication date and time in Eastern Time.",
      "Kept timestamps stored in UTC so the displayed time automatically follows Eastern daylight-saving changes.",
    ],
  },
  {
    id: "sitewide-team-manager-labels",
    date: "2026-08-25",
    title: "Made team ownership clearer across the site",
    summary:
      "Visitors can now see who manages each franchise anywhere league teams are compared or discussed.",
    changes: [
      "Added manager names alongside team names throughout standings, matchups, rankings, records, drafts, transactions, polls, and league history.",
      "Used compact manager labels in information-dense areas so the added context does not overwhelm the page.",
      "Kept franchise profile pages unchanged because those pages already identify the manager prominently.",
      "Matched historical team names to their current franchise managers while preserving the correct legacy names for each season.",
    ],
  },
  {
    id: "preseason-sleeper-data-corrections",
    date: "2026-08-25",
    title: "Corrected preseason league data and recent moves",
    summary:
      "Team profiles and the homepage now use the current 2026 rosters without treating unplayed preseason matchups as completed games.",
    changes: [
      "Corrected active team rosters so franchise profiles use the current 2026 Sleeper league instead of last season’s roster data.",
      "Removed blank Week 2 matchups that had been mistaken for ties and restored Recent Form to the latest genuinely completed games.",
      "Prevented future preseason schedules from being counted as completed matchups, standings, or franchise records.",
      "Repaired roster snapshots so every weekly snapshot is saved under the correct season.",
      "Imported the latest post-draft roster moves and updated preseason automation to keep capturing them.",
      "Changed the homepage League Wire to lead with the newest completed moves, including free-agent activity.",
    ],
  },
  {
    id: "admin-reader-poll-workspace-refresh",
    date: "2026-08-24",
    title: "Improved the Reader Poll workspace",
    summary:
      "Administrators now have a clearer control center for weekly ballots, email delivery, and private ballot review.",
    changes: [
      "Redesigned the Reader Poll workspace to match the polished visual style used throughout the Editorial Office.",
      "Improved the ballot controls, participation summary, weekly digest panel, and recent delivery history.",
      "Added an administrator-only Submitted Ballots section that follows the selected season and week.",
      "Allowed administrators to review each reader’s complete ranking before the edition becomes visible publicly.",
      "Kept active ballots sealed from readers until the public voting window closes.",
    ],
  },
  {
    id: "wednesday-weekly-digest-schedule",
    date: "2026-08-24",
    title: "Scheduled the weekly Gazette email",
    summary:
      "Readers who opt into the weekly digest will now receive it automatically on Wednesday mornings during the season.",
    changes: [
      "Added a protected Wednesday-morning delivery schedule for the weekly Gazette digest.",
      "Kept duplicate editions and overlapping delivery attempts from sending the same weekly email twice.",
      "Updated the Readers workspace to show the new delivery day and retain administrator-only test emails.",
      "Documented the schedule, required credentials, and first-run verification steps for future administrators.",
    ],
  },
  {
    id: "franchise-profile-history-details",
    date: "2026-08-23",
    title: "Expanded franchise season history",
    summary:
      "Team profiles now give readers a more complete view of where each franchise finished and who appeared on its recent rosters.",
    changes: [
      "Added each franchise’s final placement to the season-by-season table when it did not finish as champion or runner-up.",
      "Added archived 2024 and 2025 rosters alongside the existing 2022 and 2023 history.",
      "Kept neighboring roster cards compact when one season is expanded, removing the misleading blank space.",
    ],
  },
  {
    id: "homepage-full-league-standings",
    date: "2026-08-23",
    title: "Showed the full league standings on the homepage",
    summary:
      "Readers can now see every team’s current position directly in the League at a Glance section.",
    changes: [
      "Expanded the homepage standings table from the top five teams to the complete league table.",
      "Updated the panel title and link wording to make the full standings view clearer.",
      "Kept the compact table layout and small-screen scrolling behavior intact.",
    ],
  },
  {
    id: "photo-desk-workflow-refresh",
    date: "2026-08-23",
    title: "Made the Photo Desk easier to use",
    summary:
      "Editors now have a cleaner artwork library and a more dependable way to choose, place, and describe story images.",
    changes: [
      "Reorganized the administrator Photo Desk around a focused image library, clearer search and filters, and an expandable upload area.",
      "Redesigned the Article Editor artwork window into a simple choose, adjust, and insert workflow that scrolls without moving the page behind it.",
      "Updated featured-image descriptions whenever different artwork is selected instead of retaining text from the previous image.",
      "Allowed editors to add inline artwork before a new story has a headline or has been saved as a draft.",
      "Corrected styling for dynamically loaded statistics and artwork cards so the full Photo Desk matches the rest of the Editorial Office.",
    ],
  },
  {
    id: "standalone-photo-desk-assets",
    date: "2026-08-22",
    title: "Added a standalone Photo Desk library",
    summary:
      "Administrators can now upload and organize artwork before it is attached to a published story.",
    changes: [
      "Added a dedicated Photo Desk upload form with a title, alternative text, and optional caption.",
      "Stored standalone photos separately from stories while keeping them available in the Article Editor's artwork picker.",
      "Added filters, search, image URL copying, and safe deletion for unused Photo Desk photos.",
      "Protected the new photo records and storage folder with administrator-only permissions.",
    ],
  },
  {
    id: "homepage-completed-season-fallback",
    date: "2026-08-20",
    title: "Kept the homepage useful before the new season begins",
    summary:
      "The homepage now shows the latest completed season’s scoreboard and standings until the active season has recorded results.",
    changes: [
      "Added a shared check for active-season matchup and standings data before choosing the homepage league snapshot.",
      "Falls back to the most recent completed season instead of mixing older legacy matchups into the upcoming season view.",
      "Kept scoreboard links pointed at the season they are actually showing.",
    ],
  },
  {
    id: "article-editor-rich-text-upgrades",
    date: "2026-08-19",
    title: "Added more ways to shape a story",
    summary:
      "The Article Editor now gives writers more control over emphasis, layout, image context, and standout quotes.",
    changes: [
      "Added left, center, and right text alignment plus strikethrough formatting.",
      "Added optional captions to inline images, with an edit action for selected artwork.",
      "Added a styled pull-quote block for important lines or memorable remarks.",
      "Updated public stories and the editor preview so the new formats look consistent for readers.",
    ],
  },
  {
    id: "matchups-season-selector-empty-state",
    date: "2026-08-19",
    title: "Made the Matchups season picker easier to use",
    summary:
      "The Matchups page now opens on the newest season with recorded games and keeps the season controls visible when a season has not started yet.",
    changes: [
      "Stopped an upcoming season with no matchup results from replacing the useful historical view on the landing page.",
      "Kept the current season in the season picker so readers can switch to it as soon as games are available.",
      "Added a clear no-weeks message while keeping the season and week controls available for browsing.",
    ],
  },
  {
    id: "public-page-performance-pass",
    date: "2026-08-19",
    title: "Made public pages load faster",
    summary:
      "Public league pages now reuse safe short-lived responses and send less data before the page becomes interactive.",
    changes: [
      "Added short CDN caching for public league and archive pages while keeping account, admin, poll, and comment-sensitive pages private.",
      "Loaded the homepage's independent league sections in parallel instead of waiting for each data source one at a time.",
      "Stopped Gazette list and search pages from downloading full rich-text story bodies they never display.",
      "Deferred the reader sign-in check until the browser is idle so public pages can become interactive sooner.",
    ],
  },
  {
    id: "account-management",
    date: "2026-08-19",
    title: "Added administrator account management",
    summary:
      "Administrators can now review registered accounts in one place and remove an account when necessary.",
    changes: [
      "Added an Accounts area to the Editorial Desk with search, role badges, join dates, and contributor-access controls.",
      "Added a confirmed administrator-only account deletion action while protecting the signed-in administrator from deleting their own account.",
      "Kept published Gazette stories in place when an author's account is removed, while clearing the account's reader activity and comments.",
      "Added a small featured-image reminder to the story editor and a safe self-service deletion path for reader-only accounts.",
    ],
  },
  {
    id: "editorial-story-list-actions",
    date: "2026-08-19",
    title: "Made story-list management faster",
    summary:
      "Administrators can now permanently delete stories directly from the editorial story list without opening each story first.",
    changes: [
      "Added a confirmed Delete action to administrator story rows, including cleanup for an unused featured image.",
      "Kept deletion controls hidden from Op-Ed contributors, who can still manage stories within their existing permissions.",
      "Restyled Edit, View live, and Delete actions as clearer pill-shaped controls with distinct danger styling.",
    ],
  },
  {
    id: "teams-complete-former-names",
    date: "2026-08-18",
    title: "Cleaned up former team names",
    summary:
      "The Teams directory no longer displays incomplete historical names that end with an ellipsis.",
    changes: [
      "Removed truncated former names from team cards and profiles.",
      "Kept the complete historical identities and matching data available for league records and archive views.",
    ],
  },
  {
    id: "franchise-directory-rankings",
    date: "2026-08-14",
    title: "Added all-time franchise context to the Teams page",
    summary:
      "The Teams directory now shows each franchise’s complete league-history record and sorts the cards by overall performance.",
    changes: [
      "Replaced the latest-season-only record and points with totals from every completed season in the league archive.",
      "Added an overall franchise ranking based on win percentage, total wins, and points scored.",
      "Sorted the team cards by that ranking and explained the method on the page.",
    ],
  },
  {
    id: "public-data-page-empty-states",
    date: "2026-08-14",
    title: "Made more league pages helpful when data is missing",
    summary:
      "Statistics, Draft Archive, and Transactions now explain when there is nothing to show and offer a clear way to keep browsing.",
    changes: [
      "Added a Matchups link to the Statistics and Draft Archive empty states so readers can continue exploring available league data.",
      "Clarified when Statistics are waiting for completed matchup results instead of showing a generic blank page.",
      "Added a one-click Reset filters link when a Transactions search returns no matching activity.",
    ],
  },
  {
    id: "public-data-empty-states",
    date: "2026-08-14",
    title: "Made empty league pages more helpful",
    summary:
      "Public standings, records, and perfect-lineup pages now explain when data is unavailable and point readers toward a useful next step.",
    changes: [
      "Replaced blank standings tables with a clear explanation and a link to Matchups.",
      "Kept empty season controls off the page when no historical seasons are available.",
      "Clarified when a Perfect Lineup is waiting for weekly player scores to be synchronized.",
    ],
  },
  {
    id: "accessibility-foundation",
    date: "2026-08-14",
    title: "Strengthened the site's accessibility foundation",
    summary:
      "Public reading and commenting controls now communicate their state more clearly to keyboard and assistive-technology users, with calmer behavior for reduced-motion preferences.",
    changes: [
      "Improved reduced-motion handling so animations and transitions are also suppressed for readers who request less movement.",
      "Added initial pressed-state information to rich-text formatting controls before the editor finishes loading.",
      "Connected comment editors to their character counters and removed duplicate editor extensions that could create confusing behavior.",
      "Added spacing for anchored sections so sticky navigation does not cover the destination heading.",
    ],
  },
  {
    id: "public-data-freshness",
    date: "2026-08-13",
    title: "Added freshness context to public league pages",
    summary:
      "Matchups and Standings now show when active-season league data was last synchronized, alongside the current week context.",
    changes: [
      "Added the active league's last synchronization time to the public season-context panel.",
      "Kept historical seasons clearly labeled as preserved archive views without implying a current refresh.",
      "Used the same freshness treatment across Matchups and Standings for a more consistent public experience.",
    ],
  },
  {
    id: "gazette-archive-browse-bar",
    date: "2026-08-13",
    title: "Made Gazette story browsing easier",
    summary:
      "The public Gazette archive now makes its category filters and story counts easier to understand at a glance.",
    changes: [
      "Added a browse bar that shows how many published stories belong to each available category.",
      "Added a short archive summary that updates when a reader filters to one category.",
      "Updated the archive heading to name the selected category instead of always saying Latest Dispatches.",
    ],
  },
  {
    id: "public-season-context",
    date: "2026-08-13",
    title: "Made the league data archive easier to understand",
    summary:
      "Matchups and Standings now explain whether you are viewing the active season or a preserved historical season.",
    changes: [
      "Added a shared season-context panel to the public Matchups and Standings pages.",
      "Highlighted the active season and current league week when that information is available.",
      "Clarified that older seasons are archive views whose recorded results remain unchanged.",
    ],
  },
  {
    id: "readers-poll-active-season",
    date: "2026-08-13",
    title: "Aligned the Readers Poll with the active season",
    summary:
      "The admin Readers Poll workspace now opens on the same season and week currently being used by the active Sleeper league.",
    changes: [
      "Stopped the ballot controls from defaulting to the most recent historical results row.",
      "Used the active Sleeper season and current week when setting up a new ballot window.",
      "Kept historical ballot windows available when an administrator intentionally selects an older season or week.",
    ],
  },
  {
    id: "weekly-digest-safety",
    date: "2026-08-13",
    title: "Made weekly Gazette emails safer to operate",
    summary:
      "The weekly digest now protects each edition from duplicate sends and gives administrators clearer information when delivery is incomplete.",
    changes: [
      "Added a unique season-and-week key so a completed digest cannot be sent twice by an overlapping or repeated trigger.",
      "Limited test deliveries to signed-in administrators and validated the test address before sending.",
      "Added explicit completed, partial, and failed delivery outcomes with checked database updates.",
      "Removed recipient addresses and provider response bodies from error logs while keeping useful delivery counts.",
    ],
  },
  {
    id: "sleeper-sync-health",
    date: "2026-08-12",
    title: "Added a clearer Sleeper sync health check",
    summary:
      "Administrators can now see whether the active-season refreshes are healthy, still running, or need attention.",
    changes: [
      "Prevented scheduled Sleeper refreshes from overlapping each other while one run is still in progress.",
      "Added a health summary showing the latest successful run, active runs, and runs that appear stuck.",
      "Added clearer automated mode names, durations, and failure details to the sync history.",
      "Added a short summary to each GitHub Actions run so scheduled refreshes are easier to review.",
    ],
  },
  {
    id: "sleeper-automation",
    date: "2026-08-11",
    title: "Automated active-season Sleeper updates",
    summary:
      "The League Gazette can now keep the active season's league data refreshed on a schedule while showing administrators when a dataset needs attention.",
    changes: [
      "Added protected hourly, six-hour, daily, and weekly-finalization refreshes for the active 2026 Sleeper league.",
      "Kept historical seasons outside the scheduled update path, with checks that confirm the league ID and season before anything is written.",
      "Added safe retries, run history, and non-overwriting roster snapshots so a temporary Sleeper or network problem does not replace older records.",
      "Added Fresh, Stale, and Not synced labels to the administrator Sleeper workspace so data problems are easier to spot.",
    ],
  },
  {
    id: "sleeper-data-styling",
    date: "2026-08-09",
    title: "Polished the Sleeper Data workspace",
    summary:
      "The backend Sleeper Data page now has clearer sections, easier-to-read sync history, and a more consistent editorial-office look.",
    changes: [
      "Reworked the league summary and import target into clearer panels with stronger hierarchy.",
      "Formatted dataset freshness rows and sync history so labels, timestamps, record counts, and results no longer run together.",
      "Improved sync action cards, status badges, technical details, and responsive behavior on smaller screens.",
    ],
  },
  {
    id: "gazette-category-filters",
    date: "2026-08-09",
    title: "Cleaned up Gazette story categories",
    summary:
      "Power Rankings is no longer an article category, and the public Gazette now shows only filters that have stories to read.",
    changes: [
      "Removed Power Rankings from the category choices used for new Gazette articles.",
      "Kept older Power Rankings stories intact and editable without making the category available for new stories.",
      "Updated the public category bar to hide empty categories and include active categories represented by published stories.",
    ],
  },
  {
    id: "matchup-player-statuses",
    date: "2026-08-09",
    title: "Added player availability notes to current matchups",
    summary:
      "The matchup lineup view now highlights useful Sleeper updates such as Questionable, Out, and Injured Reserve.",
    changes: [
      "Added player availability information to the matchup lineup data returned from Sleeper records.",
      "Showed a small status badge beside players in the current season's active or upcoming matchup weeks.",
      "Kept older completed matchups and historical seasons free of current-status labels so archived games are not misleading.",
    ],
  },
  {
    id: "matchup-desktop-alignment",
    date: "2026-08-09",
    title: "Aligned matchup cards on wider screens",
    summary:
      "Desktop matchup cards now keep team names and scores lined up even when one team has a much longer name.",
    changes: [
      "Gave the two team identity areas a shared desktop rhythm so long and short names begin consistently.",
      "Aligned both scores along the same baseline on larger screens.",
      "Kept the stacked mobile layout unchanged, where the original spacing already worked well.",
    ],
  },
  {
    id: "contributor-category-access",
    date: "2026-08-09",
    title: "Kept contributor stories in the Op-Ed lane",
    summary:
      "Op-Ed contributors now see only the categories they are allowed to use when drafting a story.",
    changes: [
      "Removed the brief flash of admin-only category choices while the story editor checks an account.",
      "Kept the full category selector available to administrators while showing contributors only the approved Op-Ed categories.",
      "Retained the database safeguard that rejects contributor stories submitted outside the Op-Ed category.",
    ],
  },
  {
    id: "gazette-comments",
    date: "2026-08-09",
    title: "Opened Gazette stories to reader conversation",
    summary:
      "Signed-in readers can now share their thoughts directly on published stories, with the same familiar formatting tools used by the editorial team.",
    changes: [
      "Added a reader comment section to every published Gazette story; comments appear immediately after they are posted.",
      "Let readers edit their own comments while keeping other readers' comments protected from changes.",
      "Added bold, italic, underline, links, images, headings, lists, quotes, dividers, and undo/redo to the comment editor.",
      "Stored formatted comments securely and limited comment access to published stories and the signed-in reader who owns each comment.",
    ],
  },
  {
    id: "reader-poll-workflow",
    date: "2026-08-09",
    title: "Made Reader Poll voting clearer and fairer",
    summary:
      "Readers now vote only on the current week, with private ballots and a separate archive for completed editions.",
    changes: [
      "Updated the poll to say ‘Rank all league teams’ so it remains accurate if the league size changes.",
      "Separated the current-week ballot from previous-week results and prevented submissions for past or future weeks.",
      "Kept current votes hidden until the voting window closes, including at the database access level.",
      "Removed sign-in and account-creation links for readers who are already signed in.",
    ],
  },
  {
    id: "historical-lineups",
    date: "2026-08-09",
    title: "Completed the 2022 and 2023 league archives",
    summary:
      "The historical seasons now work across the public archive, including player-level lineup records and franchise history.",
    changes: [
      "Added 2022 and 2023 matchup, standings, roster, draft, transaction, and record data to the public archive.",
      "Connected historical team names to their current franchise profiles while preserving the names used in each older season.",
      "Built Weekly Perfect Lineup and Positional Record Lineup views from the player scores captured in historical matchup rosters.",
      "Added archived roster views to team profiles and expanded the season selectors to include 2022 and 2023.",
    ],
  },
  {
    id: "changelog-formatting",
    date: "2026-08-09",
    title: "Polished the changelog update cards",
    summary:
      "The private change history is now easier to scan, with each update presented as its own readable card.",
    changes: [
      "Separated update numbers and references so they no longer run together.",
      "Added clearer card borders, spacing, shadows, and headings.",
      "Improved the layout for both wide screens and smaller devices.",
    ],
  },
  {
    id: "admin-changelog",
    date: "2026-08-09",
    title: "Added a private website changelog",
    summary:
      "Administrators now have one place to review what changed on the website and why it matters.",
    changes: [
      "Added an administrator-only Changelog page to the editorial portal.",
      "Protected changelog details behind the same account checks used by other administrative tools.",
      "Established a plain-language format for recording future website updates by date.",
    ],
  },
  {
    id: "8e5da804",
    date: "2026-08-09",
    title: "Made buttons feel more responsive",
    summary:
      "Buttons now give clearer visual feedback when someone points to or presses them.",
    changes: [
      "Changed the mouse cursor to a pointer when hovering over an available button.",
      "Added a brief pressed animation so clicks are easier to recognize.",
      "Kept movement disabled for visitors who prefer reduced motion.",
    ],
  },
  {
    id: "19a6fea2",
    date: "2026-08-09",
    title: "Recorded the production review",
    summary:
      "The project handbook now records which important live-site pages and account safeguards were checked after deployment.",
    changes: [
      "Documented the successful production walkthrough.",
      "Recorded the deployed version so future releases have a known comparison point.",
    ],
  },
  {
    id: "e9f22522",
    date: "2026-08-09",
    title: "Restored the 2022 and 2023 league archives",
    summary:
      "Earlier league seasons now have the historical information needed by public archive pages.",
    changes: [
      "Added legacy matchup, roster, transaction, team, and draft records for 2022 and 2023.",
      "Expanded historical coverage without changing current-season data.",
    ],
  },
  {
    id: "ba2fa607",
    date: "2026-08-09",
    title: "Added a complete project handbook and recovery reference",
    summary:
      "The website's setup, publishing workflow, data sources, and recovery information are now documented in one maintained handbook.",
    changes: [
      "Documented the website architecture, editorial workflow, database, deployment, and development process.",
      "Added a verified copy of the production database structure for recovery and comparison.",
      "Recorded known operational gaps so they can be addressed safely over time.",
    ],
  },
  {
    id: "b4adfa5b",
    date: "2026-08-09",
    title: "Recorded the preview deployment review",
    summary:
      "The handbook now records the checks completed against the preview version before it reached the live site.",
    changes: [
      "Documented preview behavior across representative public and administrative pages.",
      "Captured the verification result for future release comparisons.",
    ],
  },
];
