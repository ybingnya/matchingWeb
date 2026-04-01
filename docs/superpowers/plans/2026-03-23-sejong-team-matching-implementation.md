# Sejong Team Matching MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an MVP web service for Sejong University students to create profiles, browse team recruitment posts by activity type, and manage applications and invitations.

**Architecture:** Use a Next.js App Router application with Supabase for authentication and Postgres storage. Keep the first release narrow: email-based signup, profile completion, recruitment post CRUD, activity-first search, and application/invitation state changes, with server actions or route handlers enforcing ownership and status rules.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS, Supabase Auth, Supabase Postgres, Vitest, Testing Library, Playwright

---

## File Structure

### Application Shell

- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/layout/site-header.tsx`
- Create: `src/components/layout/site-shell.tsx`

### Supabase Integration

- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `src/lib/auth/session.ts`
- Create: `src/lib/env.ts`
- Create: `supabase/config.toml`
- Create: `supabase/migrations/20260323_initial_schema.sql`
- Create: `.env.example`

### Domain Modules

- Create: `src/lib/constants/activity-types.ts`
- Create: `src/lib/types/database.ts`
- Create: `src/lib/validators/profile.ts`
- Create: `src/lib/validators/recruitment-post.ts`
- Create: `src/lib/validators/application.ts`
- Create: `src/lib/data/profiles.ts`
- Create: `src/lib/data/recruitment-posts.ts`
- Create: `src/lib/data/applications.ts`
- Create: `src/lib/data/invitations.ts`

### Auth and Onboarding Pages

- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/signup/page.tsx`
- Create: `src/app/(auth)/verify/page.tsx`
- Create: `src/app/onboarding/page.tsx`

### Product Pages

- Create: `src/app/posts/page.tsx`
- Create: `src/app/posts/new/page.tsx`
- Create: `src/app/posts/[postId]/page.tsx`
- Create: `src/app/people/page.tsx`
- Create: `src/app/people/[profileId]/page.tsx`
- Create: `src/app/my/page.tsx`

### Reusable UI

- Create: `src/components/home/activity-card.tsx`
- Create: `src/components/posts/post-card.tsx`
- Create: `src/components/posts/post-form.tsx`
- Create: `src/components/people/profile-card.tsx`
- Create: `src/components/people/profile-form.tsx`
- Create: `src/components/status/status-badge.tsx`
- Create: `src/components/filters/activity-filter.tsx`

### Server Actions / Route Handlers

- Create: `src/app/actions/auth.ts`
- Create: `src/app/actions/profile.ts`
- Create: `src/app/actions/posts.ts`
- Create: `src/app/actions/applications.ts`
- Create: `src/app/actions/invitations.ts`

### Test Files

- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `src/test/setup.ts`
- Create: `tests/unit/profile-validator.test.ts`
- Create: `tests/unit/recruitment-post-validator.test.ts`
- Create: `tests/unit/application-rules.test.ts`
- Create: `tests/integration/home-page.test.tsx`
- Create: `tests/integration/posts-page.test.tsx`
- Create: `tests/e2e/onboarding.spec.ts`

## Task 1: Initialize the Next.js Project

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`

- [ ] **Step 1: Write the failing smoke test for the home page**

```tsx
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/page";

it("shows the activity categories on the home page", () => {
  render(<HomePage />);
  expect(screen.getByText("캡스톤디자인")).toBeInTheDocument();
  expect(screen.getByText("공모전")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/integration/home-page.test.tsx`
Expected: FAIL because the app entry files do not exist yet

- [ ] **Step 3: Scaffold the Next.js app with Tailwind and base layout**

```tsx
export default function HomePage() {
  return (
    <main>
      <h1>세종대학교 팀 매칭</h1>
      <ul>
        <li>캡스톤디자인</li>
        <li>공모전</li>
        <li>창업경진대회</li>
        <li>비교과 프로그램</li>
        <li>팀플 수업</li>
      </ul>
    </main>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/integration/home-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add package.json next.config.ts tsconfig.json postcss.config.js tailwind.config.ts src/app/layout.tsx src/app/page.tsx src/app/globals.css tests/integration/home-page.test.tsx
git commit -m "chore: scaffold nextjs app shell"
```

## Task 2: Add Supabase Configuration and Environment Boundaries

**Files:**
- Create: `.env.example`
- Create: `src/lib/env.ts`
- Create: `src/lib/supabase/client.ts`
- Create: `src/lib/supabase/server.ts`
- Create: `supabase/config.toml`

- [ ] **Step 1: Write the failing environment validation test**

```ts
import { getEnv } from "@/lib/env";

it("requires supabase environment variables", () => {
  expect(() => getEnv()).toThrow(/SUPABASE_URL/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/env.test.ts`
Expected: FAIL because `src/lib/env.ts` does not exist

- [ ] **Step 3: Implement typed env parsing and Supabase client helpers**

```ts
export function getEnv() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  return { supabaseUrl };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/env.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add .env.example src/lib/env.ts src/lib/supabase/client.ts src/lib/supabase/server.ts supabase/config.toml tests/unit/env.test.ts
git commit -m "chore: configure supabase environment"
```

## Task 3: Create the Initial Database Schema

**Files:**
- Create: `supabase/migrations/20260323_initial_schema.sql`
- Create: `src/lib/types/database.ts`
- Test: `tests/unit/application-rules.test.ts`

- [ ] **Step 1: Write the failing rule test for duplicate applications**

```ts
import { canApplyToPost } from "@/lib/validators/application";

it("blocks duplicate applications to the same recruitment post", () => {
  expect(
    canApplyToPost({
      isRecruiting: true,
      hasExistingApplication: true,
    }),
  ).toEqual({ ok: false, reason: "duplicate_application" });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/application-rules.test.ts`
Expected: FAIL because the validator does not exist

- [ ] **Step 3: Define database tables and shared TypeScript types**

```sql
create table profiles (...);
create table recruitment_posts (...);
create table applications (...);
create table invitations (...);
```

- [ ] **Step 4: Run test to verify it passes after adding validator and types**

Run: `pnpm vitest tests/unit/application-rules.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add supabase/migrations/20260323_initial_schema.sql src/lib/types/database.ts src/lib/validators/application.ts tests/unit/application-rules.test.ts
git commit -m "feat: add initial schema and application rules"
```

## Task 4: Implement School Email Signup and Verification Flow

**Files:**
- Create: `src/app/(auth)/signup/page.tsx`
- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/verify/page.tsx`
- Create: `src/app/actions/auth.ts`
- Test: `tests/e2e/onboarding.spec.ts`

- [ ] **Step 1: Write the failing onboarding E2E test for school email restriction**

```ts
test("rejects non-school email during signup", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("이메일").fill("user@gmail.com");
  await page.getByRole("button", { name: "가입" }).click();
  await expect(page.getByText("세종대학교 이메일만 가입할 수 있습니다")).toBeVisible();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm playwright test tests/e2e/onboarding.spec.ts --grep "school email"`
Expected: FAIL because signup flow is not implemented

- [ ] **Step 3: Implement signup form and domain validation**

```ts
const allowedDomains = ["sju.ac.kr"];
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm playwright test tests/e2e/onboarding.spec.ts --grep "school email"`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/(auth)/signup/page.tsx src/app/(auth)/login/page.tsx src/app/(auth)/verify/page.tsx src/app/actions/auth.ts tests/e2e/onboarding.spec.ts
git commit -m "feat: add school email signup flow"
```

## Task 5: Build Profile Onboarding and Validation

**Files:**
- Create: `src/app/onboarding/page.tsx`
- Create: `src/components/people/profile-form.tsx`
- Create: `src/lib/validators/profile.ts`
- Create: `src/app/actions/profile.ts`
- Test: `tests/unit/profile-validator.test.ts`

- [ ] **Step 1: Write the failing profile validator test**

```ts
import { profileSchema } from "@/lib/validators/profile";

it("requires department, student number, and preferred activities", () => {
  const result = profileSchema.safeParse({});
  expect(result.success).toBe(false);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/profile-validator.test.ts`
Expected: FAIL because the schema does not exist

- [ ] **Step 3: Implement profile schema and onboarding form**

```ts
export const profileSchema = z.object({
  department: z.string().min(1),
  studentNumber: z.string().min(1),
  grade: z.string().min(1),
  preferredActivities: z.array(z.string()).min(1),
});
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/profile-validator.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/onboarding/page.tsx src/components/people/profile-form.tsx src/lib/validators/profile.ts src/app/actions/profile.ts tests/unit/profile-validator.test.ts
git commit -m "feat: add profile onboarding flow"
```

## Task 6: Build the Home Page and Activity-First Navigation

**Files:**
- Create: `src/components/home/activity-card.tsx`
- Modify: `src/app/page.tsx`
- Create: `src/lib/constants/activity-types.ts`
- Test: `tests/integration/home-page.test.tsx`

- [ ] **Step 1: Extend the failing home page test to require activity cards**

```tsx
expect(screen.getByRole("link", { name: /캡스톤디자인/i })).toHaveAttribute(
  "href",
  "/posts?activity=capstone",
);
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/integration/home-page.test.tsx`
Expected: FAIL because activity cards are not link-based yet

- [ ] **Step 3: Implement activity constants and clickable cards**

```ts
export const ACTIVITY_TYPES = [
  { value: "capstone", label: "캡스톤디자인" },
  { value: "contest", label: "공모전" },
];
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/integration/home-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx src/components/home/activity-card.tsx src/lib/constants/activity-types.ts tests/integration/home-page.test.tsx
git commit -m "feat: add activity-first homepage navigation"
```

## Task 7: Implement Recruitment Post Creation

**Files:**
- Create: `src/components/posts/post-form.tsx`
- Create: `src/app/posts/new/page.tsx`
- Create: `src/lib/validators/recruitment-post.ts`
- Create: `src/app/actions/posts.ts`
- Test: `tests/unit/recruitment-post-validator.test.ts`

- [ ] **Step 1: Write the failing recruitment post validator test**

```ts
import { recruitmentPostSchema } from "@/lib/validators/recruitment-post";

it("requires activity type, title, recruitment count, and deadline", () => {
  expect(recruitmentPostSchema.safeParse({}).success).toBe(false);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/recruitment-post-validator.test.ts`
Expected: FAIL because the schema does not exist

- [ ] **Step 3: Implement form validation and create-post action**

```ts
export const recruitmentPostSchema = z.object({
  activityType: z.string().min(1),
  title: z.string().min(1),
  recruitmentCount: z.coerce.number().int().positive(),
  deadline: z.string().min(1),
});
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/recruitment-post-validator.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/posts/post-form.tsx src/app/posts/new/page.tsx src/lib/validators/recruitment-post.ts src/app/actions/posts.ts tests/unit/recruitment-post-validator.test.ts
git commit -m "feat: add recruitment post creation"
```

## Task 8: Implement Recruitment Post Listing and Filters

**Files:**
- Create: `src/app/posts/page.tsx`
- Create: `src/components/posts/post-card.tsx`
- Create: `src/components/filters/activity-filter.tsx`
- Create: `src/lib/data/recruitment-posts.ts`
- Test: `tests/integration/posts-page.test.tsx`

- [ ] **Step 1: Write the failing posts page integration test**

```tsx
it("filters posts by activity type", async () => {
  render(await PostsPage({ searchParams: Promise.resolve({ activity: "capstone" }) }));
  expect(screen.getByText("캡스톤디자인")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/integration/posts-page.test.tsx`
Expected: FAIL because the posts page does not exist

- [ ] **Step 3: Implement posts data loader, filters, and cards**

```ts
const activity = searchParams.activity ?? "all";
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/integration/posts-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/posts/page.tsx src/components/posts/post-card.tsx src/components/filters/activity-filter.tsx src/lib/data/recruitment-posts.ts tests/integration/posts-page.test.tsx
git commit -m "feat: add recruitment post listing"
```

## Task 9: Implement Recruitment Post Detail and Application Submission

**Files:**
- Create: `src/app/posts/[postId]/page.tsx`
- Modify: `src/app/actions/applications.ts`
- Modify: `src/lib/data/applications.ts`
- Test: `tests/unit/application-rules.test.ts`

- [ ] **Step 1: Add the failing test for closed-post submission blocking**

```ts
it("blocks applications to closed recruitment posts", () => {
  expect(
    canApplyToPost({
      isRecruiting: false,
      hasExistingApplication: false,
    }),
  ).toEqual({ ok: false, reason: "post_closed" });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/application-rules.test.ts`
Expected: FAIL because the closed-post rule is not implemented

- [ ] **Step 3: Implement post detail page and application action**

```ts
if (post.status !== "recruiting") {
  return { ok: false, reason: "post_closed" };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/application-rules.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/posts/[postId]/page.tsx src/app/actions/applications.ts src/lib/data/applications.ts tests/unit/application-rules.test.ts
git commit -m "feat: add applications from recruitment posts"
```

## Task 10: Implement Student Directory and Profile Search

**Files:**
- Create: `src/app/people/page.tsx`
- Create: `src/components/people/profile-card.tsx`
- Create: `src/lib/data/profiles.ts`
- Test: `tests/integration/people-page.test.tsx`

- [ ] **Step 1: Write the failing people directory test**

```tsx
it("shows students filtered by preferred activity", async () => {
  render(await PeoplePage({ searchParams: Promise.resolve({ activity: "contest" }) }));
  expect(screen.getByText("공모전")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/integration/people-page.test.tsx`
Expected: FAIL because the people page does not exist

- [ ] **Step 3: Implement people directory filtering**

```ts
const preferredActivity = searchParams.activity;
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/integration/people-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/people/page.tsx src/components/people/profile-card.tsx src/lib/data/profiles.ts tests/integration/people-page.test.tsx
git commit -m "feat: add student profile directory"
```

## Task 11: Implement Invitation Submission from Profile Detail

**Files:**
- Create: `src/app/people/[profileId]/page.tsx`
- Create: `src/app/actions/invitations.ts`
- Create: `src/lib/data/invitations.ts`
- Test: `tests/unit/invitation-rules.test.ts`

- [ ] **Step 1: Write the failing invitation rule test**

```ts
import { canInviteStudent } from "@/lib/validators/application";

it("blocks duplicate invitations for the same post and student", () => {
  expect(
    canInviteStudent({
      hasExistingInvitation: true,
      postStatus: "recruiting",
    }),
  ).toEqual({ ok: false, reason: "duplicate_invitation" });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/invitation-rules.test.ts`
Expected: FAIL because the invitation rule does not exist

- [ ] **Step 3: Implement invitation action and profile detail page**

```ts
if (input.hasExistingInvitation) {
  return { ok: false, reason: "duplicate_invitation" };
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/invitation-rules.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/people/[profileId]/page.tsx src/app/actions/invitations.ts src/lib/data/invitations.ts tests/unit/invitation-rules.test.ts
git commit -m "feat: add invitations from student profiles"
```

## Task 12: Build the My Activity Dashboard

**Files:**
- Create: `src/app/my/page.tsx`
- Create: `src/components/status/status-badge.tsx`
- Modify: `src/lib/data/applications.ts`
- Modify: `src/lib/data/invitations.ts`
- Modify: `src/lib/data/recruitment-posts.ts`
- Test: `tests/integration/my-page.test.tsx`

- [ ] **Step 1: Write the failing dashboard integration test**

```tsx
it("shows created posts, sent applications, and received invitations", async () => {
  render(await MyPage());
  expect(screen.getByText("내 모집글")).toBeInTheDocument();
  expect(screen.getByText("내 지원")).toBeInTheDocument();
  expect(screen.getByText("받은 제안")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/integration/my-page.test.tsx`
Expected: FAIL because the dashboard does not exist

- [ ] **Step 3: Implement the dashboard and status badges**

```tsx
<StatusBadge status="pending" />
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/integration/my-page.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/my/page.tsx src/components/status/status-badge.tsx src/lib/data/applications.ts src/lib/data/invitations.ts src/lib/data/recruitment-posts.ts tests/integration/my-page.test.tsx
git commit -m "feat: add my activity dashboard"
```

## Task 13: Enforce Accept/Reject Status Transitions

**Files:**
- Modify: `src/app/actions/applications.ts`
- Modify: `src/app/actions/invitations.ts`
- Modify: `src/lib/validators/application.ts`
- Test: `tests/unit/application-rules.test.ts`
- Test: `tests/unit/invitation-rules.test.ts`

- [ ] **Step 1: Write the failing tests for invalid transitions**

```ts
it("prevents accepting an already rejected application", () => {
  expect(
    canTransitionRequestStatus({
      currentStatus: "rejected",
      nextStatus: "accepted",
    }),
  ).toEqual({ ok: false, reason: "invalid_transition" });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm vitest tests/unit/application-rules.test.ts tests/unit/invitation-rules.test.ts`
Expected: FAIL because transition validation does not exist

- [ ] **Step 3: Add transition validation to actions**

```ts
const allowedTransitions = {
  pending: ["accepted", "rejected"],
  accepted: [],
  rejected: [],
};
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm vitest tests/unit/application-rules.test.ts tests/unit/invitation-rules.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/actions/applications.ts src/app/actions/invitations.ts src/lib/validators/application.ts tests/unit/application-rules.test.ts tests/unit/invitation-rules.test.ts
git commit -m "feat: enforce request status transitions"
```

## Task 14: Add Route Protection and Ownership Checks

**Files:**
- Create: `src/lib/auth/session.ts`
- Modify: `src/app/posts/new/page.tsx`
- Modify: `src/app/my/page.tsx`
- Modify: `src/app/actions/posts.ts`
- Modify: `src/app/actions/profile.ts`
- Test: `tests/e2e/auth-guard.spec.ts`

- [ ] **Step 1: Write the failing auth-guard E2E test**

```ts
test("redirects anonymous users from the new post page", async ({ page }) => {
  await page.goto("/posts/new");
  await expect(page).toHaveURL(/login/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm playwright test tests/e2e/auth-guard.spec.ts`
Expected: FAIL because protected routes are not guarded

- [ ] **Step 3: Add session helpers and route guards**

```ts
if (!user) redirect("/login");
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm playwright test tests/e2e/auth-guard.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/lib/auth/session.ts src/app/posts/new/page.tsx src/app/my/page.tsx src/app/actions/posts.ts src/app/actions/profile.ts tests/e2e/auth-guard.spec.ts
git commit -m "feat: protect authenticated routes"
```

## Task 15: Add Polish, Seed Data, and Final Verification

**Files:**
- Modify: `src/app/globals.css`
- Create: `supabase/seed.sql`
- Create: `README.md`

- [ ] **Step 1: Write the failing smoke check for seed-backed posts rendering**

```bash
pnpm playwright test tests/e2e/onboarding.spec.ts --grep "seeded home"
```

Expected: FAIL until seed data and final UI wiring are ready

- [ ] **Step 2: Add seed data, empty states, and setup instructions**

```sql
insert into profiles (...);
insert into recruitment_posts (...);
```

- [ ] **Step 3: Run the full verification suite**

Run: `pnpm vitest`
Expected: PASS

Run: `pnpm playwright test`
Expected: PASS

- [ ] **Step 4: Run lint and production build**

Run: `pnpm lint`
Expected: PASS

Run: `pnpm build`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css supabase/seed.sql README.md
git commit -m "docs: finalize mvp setup and verification"
```

## Notes for Execution

- Use TDD for each task exactly in the listed order: failing test, minimal implementation, passing test, commit.
- Do not add chat, ratings, or admin dashboards during MVP execution.
- Keep actions thin and validation logic isolated in `src/lib/validators/*`.
- Prefer server-side data fetching for the initial release unless a specific interaction requires client state.
- If the workspace is not yet a Git repository, initialize Git before starting Task 1 so the commit checkpoints are usable.
