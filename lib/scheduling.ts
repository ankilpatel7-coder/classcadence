// How far ahead sessions are materialized.
//
// This is the ceiling on everything that browses the future schedule — most
// importantly the make-up picker, which can only offer sessions that already
// exist in the table. At 14 days a twice-weekly student had ~4 upcoming
// classes, so a make-up effectively could only be booked in the same week.
// 35 days keeps a full 4 weeks visible with a week of slack.
export const MATERIALIZE_HORIZON_DAYS = 35;

// Short horizon used by the Today page to self-heal if the nightly
// materialize-daily cron missed a run — cheap enough to run on every page
// load, scoped to just the viewing tenant's slots.
export const SELF_HEAL_HORIZON_DAYS = 2;

// How far ahead the make-up picker lists candidate sessions. Capped by the
// materialization horizon above — asking for more just returns nothing extra.
export const MAKEUP_PICKER_HORIZON_DAYS = 28;
