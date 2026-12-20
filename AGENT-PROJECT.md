# Project Monitor — Agent Instructions

**Version:** 1.0  
**Status:** Active  
**Project:** Project Monitor  
**Related Documents:** `PRD.md`, `DESIGN.md`

---

## 1. Project Overview

Project Monitor is a personal web-based application for managing project information, tracking document deliverables, monitoring monthly progress, and generating reports.

The application replaces manual Excel-based project monitoring with a centralized system.

The primary goal is to make project and document tracking easier, more consistent, and less time-consuming.

### Core Modules

1. Dashboard Overview
2. Projects Management
3. Project Outputs Management
4. Document Tracking
5. Monthly Tracking and Snapshots
6. Personnel Management
7. Reports and Excel Export

---

## 2. Mandatory Instructions

Before implementing any feature or modifying existing code:

1. Read `PRD.md` to understand product requirements.
2. Read `DESIGN.md` to understand UI/UX specifications.
3. Inspect the existing project structure and understand the current implementation.
4. Follow the established coding conventions and architecture.
5. Reuse existing components and utilities whenever possible.
6. Avoid introducing unnecessary dependencies.
7. Do not implement features outside the defined scope without explicit approval.

**Important:** Do not assume that a feature is required simply because it seems useful. The PRD is the primary source of truth for product scope.

If requirements are ambiguous or contradictory, explain the issue and ask for clarification before implementing behavior that could affect data integrity.

---

## 3. Technology Stack

Use the following technologies unless explicitly instructed otherwise.

| Layer           | Technology                              |
| --------------- | --------------------------------------- |
| Framework       | Next.js                                 |
| Routing         | Next.js App Router                      |
| Language        | TypeScript                              |
| UI Library      | React                                   |
| Styling         | Tailwind CSS                            |
| UI Components   | shadcn/ui                               |
| Backend / BaaS  | Supabase                                |
| Database        | PostgreSQL                              |
| Authentication  | Supabase Auth                           |
| Authorization   | Server-side validation                  |
| Charts          | Recharts                                |
| Icons           | Lucide React                            |
| Package Manager | Follow the existing repository lockfile |
| ORM             | Prisma ORM 7                            |

### General Rules

- Use TypeScript throughout the application.
- Prefer functional React components.
- Use the Next.js App Router conventions.
- Use Tailwind CSS for styling.
- Use shadcn/ui components as the foundation for the interface.
- Use Recharts for data visualization.
- Use Lucide React for icons.
- Avoid unnecessary third-party libraries.

Do not replace the established technology stack without explicit approval.

---

## 4. Project Architecture

Follow a feature-oriented architecture that separates application routes, reusable components, business logic, and data access.

Recommended structure:

```text
src/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── documents/
│   │   ├── monthly-tracking/
│   │   ├── personnel/
│   │   ├── reports/
│   │   └── settings/
│   │
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── shared/
│   ├── tables/
│   ├── charts/
│   └── forms/
│
├── features/
│   ├── dashboard/
│   ├── projects/
│   ├── monitoring/
│   ├── documents/
│   ├── monthly-tracking/
│   ├── personnel/
│   └── reports/
│
├── lib/
│   ├── supabase/
│   ├── utils/
│   └── validations/
│
├── hooks/
│
└── types/
```

This structure is a guideline, not a requirement to reorganize an existing working repository unnecessarily.

### Architecture Principles

- Keep components focused on a single responsibility.
- Separate UI presentation from business logic.
- Keep database access logic organized.
- Reuse shared components.
- Avoid duplicating business rules across multiple screens.
- Keep feature-specific logic inside the corresponding feature directory.

---

## 5. Coding Standards

### 5.1 TypeScript

- Use explicit types for function parameters and return values when appropriate.
- Avoid using `any`.
- Prefer interfaces or types for reusable data structures.
- Avoid unnecessary type assertions.
- Handle nullable database fields explicitly.
- Use generated Supabase database types when available.

Example:

```ts
interface Project {
  id: string
  name: string
  platform: string
  picId: string
  createdAt: string
}
```

### 5.2 React Components

- Use functional components.
- Keep components small and maintainable.
- Extract reusable logic into custom hooks when appropriate.
- Avoid unnecessary useEffect calls.
- Use controlled form inputs when appropriate.
- Avoid unnecessary prop drilling.

Example:

```tsx
interface PageHeaderProps {
  title: string
  description?: string
  action?: React.ReactNode
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
      <div>
        <h1 className='text-2xl font-semibold'>{title}</h1>
        {description && (
          <p className='mt-1 text-sm text-muted-foreground'>{description}</p>
        )}
      </div>

      {action}
    </div>
  )
}
```

### 5.3 Naming Conventions

| Element            | Convention                  | Example               |
| ------------------ | --------------------------- | --------------------- |
| Components         | PascalCase                  | `DocumentTable.tsx`   |
| Hooks              | camelCase with `use` prefix | `useProjects.ts`      |
| Utilities          | camelCase                   | `formatDate.ts`       |
| Variables          | camelCase                   | `projectName`         |
| Types / Interfaces | PascalCase                  | `DocumentStatus`      |
| Constants          | UPPER_SNAKE_CASE            | `DOCUMENT_CATEGORIES` |
| Database tables    | snake_case                  | `project_outputs`     |
| Database columns   | snake_case                  | `created_at`          |

### 5.4 Code Quality

- Write readable and maintainable code.
- Avoid deeply nested conditional expressions.
- Avoid large components containing unrelated functionality.
- Avoid duplicated code.
- Remove unused imports and variables.
- Do not leave unnecessary console logs.
- Add comments only when they clarify non-obvious logic.

---

## 6. UI/UX Implementation Rules

All UI implementations must follow `DESIGN.md`.

### 6.1 General Interface

- Use a consistent sidebar and topbar layout.
- Maintain consistent spacing and typography.
- Use the defined color palette.
- Use reusable cards, tables, dialogs, and buttons.
- Keep interfaces clean and practical.
- Prioritize desktop usability.

### 6.2 shadcn/ui

Use shadcn/ui components where applicable.

Recommended components:

- Button
- Input
- Label
- Select
- Dialog
- Dropdown Menu
- Table
- Badge
- Card
- Tabs
- Popover
- Calendar
- Skeleton
- Tooltip
- Alert Dialog
- Sheet
- Form

Do not create custom components when an existing shadcn/ui component already satisfies the requirement.

Customize components only when necessary to match the design specification.

### 6.3 Data Tables

All major data tables should support the features required by their respective modules.

Depending on the screen, this may include:

- Search
- Filtering
- Sorting
- Pagination
- Status badges
- Row actions
- Empty states
- Loading states

Do not implement every table feature indiscriminately. Follow the requirements of each screen.

### 6.4 Forms

Forms must:

- Have clear labels.
- Identify required fields.
- Validate user input.
- Display meaningful error messages.
- Prevent duplicate submissions.
- Display loading feedback.
- Show success or failure notifications.

### 6.5 Responsive Design

- Support desktop, tablet, and mobile screens.
- Avoid fixed-width layouts that break smaller screens.
- Use responsive Tailwind utilities.
- Make tables usable on smaller screens.
- Ensure dialogs remain accessible on smaller viewports.

### 6.6 Visual Consistency

Do not introduce arbitrary:

- Colors
- Font sizes
- Spacing values
- Border radiuses
- Shadows
- Button styles

Use the design tokens and existing shared components whenever possible.

---

## 7. Supabase and Database Rules

Supabase is the primary backend and database service.

### 7.1 Database Design

Follow the data relationships defined in `PRD.md`.

Core entities include:

- Projects
- Project Outputs
- Documents
- Personnel
- Monthly Snapshots
- Snapshot Details

The database should maintain referential integrity between related records.

### 7.2 Database Conventions

- Use UUIDs for primary keys unless the existing schema requires otherwise.
- Use foreign keys for relationships.
- Use appropriate NOT NULL constraints.
- Use unique constraints where necessary.
- Use database defaults for timestamps where appropriate.
- Use indexes for frequently filtered or joined columns.
- Use explicit deletion behavior for foreign-key relationships.

### 7.3 Migrations

All database schema changes must be managed through Supabase migrations.

Rules:

1. Never rely on manual production database changes as the only record of a schema update.
2. Create migration files for schema changes.
3. Keep migrations organized and sequential.
4. Do not modify previously applied migrations without an explicit reason and a safe migration plan.
5. Review destructive migrations carefully.
6. Update generated database types when the schema changes.

### 7.4 Row Level Security

Enable Row Level Security on application tables that require user access control.

- Define explicit access policies.
- Do not assume that frontend authentication alone provides database security.
- Ensure users can only access data permitted by their policies.
- Never expose the Supabase service role key to the browser.
- Never disable RLS as a workaround for application errors.

### 7.5 Supabase Client

Separate browser and server Supabase clients according to the application's Next.js architecture.

- Use the browser client for permitted client-side operations.
- Use the server client for server-side operations.
- Keep environment variables secure.
- Never hardcode credentials in source code.

---

## 8. Business Logic Rules

These rules are essential to maintaining data consistency.

### 8.1 Project Rules

- Each project belongs to one platform (enum) in the MVP.
- Each project has one primary PIC.
- A project can contain multiple monitoring periods.
- A project can have multiple associated documents through its monitoring periods.

### 8.2 Monitoring Period Rules

- Each monitoring period belongs to one project.
- Each monitoring period is identified by project + month + year (must be unique).
- A monitoring period can contain multiple documents.
- Documents are organized by monitoring periods, not outputs.

### 8.3 Document Rules

- Each document belongs to exactly one monitoring period.
- The document platform is inherited from the parent project through the monitoring period.
- Documents can have multiple PICs assigned through the DocumentPIC many-to-many relationship.
- Do not require users to manually enter inherited platform values.
- Display inherited platform values in the appropriate interface.
- Maintain the relationship between documents, monitoring periods, and projects.

When the parent project's platform changes, ensure the displayed inherited values remain consistent.

### 8.4 Document Types

Use the document types defined in the PRD:

- BRD
- PRD
- TSD
- Testing
- Release/Deployment
- BA
- Laporan
- UAT Report
- Other

Document types are managed through the DocumentType master table. Do not introduce new types without approval.

### 8.5 Document Statuses

Use the following statuses (enum):

```ts
export const DOCUMENT_STATUSES = [
  "NOT_STARTED",
  "IN_PROGRESS",
  "DONE",
  "CARRY_OVER",
] as const
```

Display the corresponding human-readable labels:

- Not Started
- In Progress
- Done
- Carry Over

Carry Over documents remain associated with their original monitoring period. Do not create inconsistent status values across the frontend and database.

### 8.6 Personnel Rules

- Personnel records contain name, position, and active/inactive status.
- Only active personnel should be available for new PIC assignments.
- Inactive personnel must remain available as historical references.
- Deactivation must not silently remove existing project or output assignments.

---

## 9. Monthly Tracking Rules

Monthly tracking uses a dynamic calculation approach based on monitoring periods.

### 9.1 Monitoring Period Purpose

Monitoring periods organize documents by month and year within each project.

They provide the structure for calculating monthly progress without requiring separate snapshot records.

### 9.2 Monthly Calculation Requirements

When calculating monthly summaries:

1. Query ProjectMonitoring records for the selected month and year.
2. Retrieve associated document records.
3. Calculate status totals and document type summaries.
4. Calculate platform distribution.
5. Make the results available for reporting and comparison.

### 9.3 Historical Data Preservation

Monitoring periods preserve historical values through the database structure:

- Document name
- Project name
- Platform (inherited from project)
- Document type
- PICs (through DocumentPIC many-to-many)
- Document status
- Monitoring month and year

If a document is edited after being created, the monitoring period record preserves the original structure. Monthly queries retrieve data from the specific monitoring period.

### 9.4 Monthly Tracking Immutability

- Monitoring periods remain accessible for viewing and comparison.
- Document changes within a monitoring period update the monitoring period's document records.
- Monthly summaries are calculated dynamically from current monitoring period data.
- Do not create duplicate monitoring periods for the same project + month + year combination.

### 9.5 Data Organization

Do not mix document deliverable counts with separate work-item or activity counts.

Dashboard and monthly document summaries must calculate totals based on tracked document records in monitoring periods unless another metric is explicitly defined.

---

## 10. Dashboard and Reporting Rules

### 10.1 Dashboard Metrics

Dashboard metrics should be derived from the relevant document data.

Required metrics:

- Total Deliverables
- Done
- In Progress
- Not Started
- Completion Percentage

### 10.2 Completion Calculation

Use the following calculation unless the PRD is updated:

```ts
const completionRate =
  totalDeliverables > 0 ? (doneCount / totalDeliverables) * 100 : 0
```

Carryover must be handled consistently with the reporting period and the selected status aggregation rules.

Do not silently include or exclude Carryover from calculations without defining the rule.

### 10.3 Historical Charts

- Use monitoring period data for historical monthly progress.
- Query monitoring periods for the selected month and year.
- Calculate metrics from the monitoring period's associated documents.
- Ensure chart totals match the corresponding monthly calculations.

### 10.4 Excel Export

- Export data according to the selected filters.
- Keep exported values consistent with the report preview.
- Use readable column names.
- Preserve reporting period information (month and year).
- Include Word and PDF document links.
- Handle empty datasets gracefully.

---

## 11. Authentication and Security

### 11.1 Authentication

Use Supabase Auth for user authentication.

- Protect authenticated application routes.
- Handle expired or missing sessions.
- Redirect unauthenticated users to the login page.
- Do not expose private application data to unauthenticated users.

### 11.2 Environment Variables

Use environment variables for configuration.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Rules:

- Never commit real credentials.
- Keep `.env.local` out of version control.
- Only expose public configuration through `NEXT_PUBLIC_` variables.
- Use service role credentials only in trusted server-side environments when absolutely necessary.

### 11.3 Input Validation

Validate all user inputs before database operations.

- Validate required fields.
- Validate UUIDs and relationships.
- Validate document categories and statuses.
- Validate date and reporting period values.
- Prevent invalid or inconsistent relationships.
- Handle database errors safely.

Client-side validation is not a replacement for server-side validation.

---

## 12. State Management and Data Fetching

Use the simplest suitable approach for each feature.

- Prefer server components for data fetching when appropriate.
- Use client components only when interactive behavior is required.
- Keep server-only code out of client bundles.
- Avoid unnecessary global state.
- Use URL search parameters for shareable filters where appropriate.
- Handle loading, error, and empty states consistently.

Do not introduce a global state management library unless the project has a clear need for it.

---

## 13. Error Handling

All data operations must handle errors properly.

Expected scenarios include:

- Network failure
- Authentication failure
- Invalid input
- Database constraint violation
- Missing records
- Duplicate snapshot creation
- Export failure

Rules:

- Display understandable error messages.
- Avoid exposing sensitive technical details.
- Log useful diagnostic information on the server where appropriate.
- Preserve user input when possible.
- Provide retry actions when appropriate.

Never silently ignore failed database operations.

---

## 14. Testing and Validation

Before considering a feature complete, verify its expected behavior.

### 14.1 Functional Testing

Test:

- Create operations
- Read operations
- Update operations
- Delete operations
- Search and filtering
- Pagination
- Form validation
- Authentication
- Snapshot creation
- Historical snapshot viewing
- Excel export

### 14.2 Business Logic Testing

Pay particular attention to:

- Project and output relationships.
- Platform inheritance.
- PIC inheritance.
- Document status calculations.
- Monthly snapshot consistency.
- Historical data preservation.
- Active and inactive personnel behavior.

### 14.3 Code Validation

After implementation, run the relevant repository checks.

Examples:

```bash
npm run lint
npm run build
```

If the repository includes test scripts, run the relevant tests as well.

Do not claim that a feature is fully verified if the relevant checks have not been executed successfully.

---

## 15. Development Workflow

Follow this workflow for each requested task.

### Step 1 — Understand

- Read the relevant requirements.
- Identify the affected module.
- Inspect the existing implementation.
- Identify dependencies and related components.

### Step 2 — Plan

- Explain the proposed implementation briefly.
- Identify affected files.
- Identify database changes, if any.
- Identify potential risks.

For complex changes, present the implementation plan before modifying the code.

### Step 3 — Implement

- Follow the established architecture.
- Reuse existing components.
- Keep changes focused.
- Follow the UI/UX design specification.
- Maintain data integrity.
- Use Prisma ORM 7 for database operations.

### Step 4 — Validate

- Check TypeScript errors.
- Run linting.
- Run relevant tests.
- Verify the affected screens.
- Check related business logic.

### Step 5 — Report

After implementation, summarize:

1. What was implemented.
2. Which files were created or modified.
3. Whether database migrations were added.
4. Which validations were executed.
5. Any remaining issues or limitations.

Do not claim completion when implementation or validation is incomplete.

---

## 16. AI Agent Restrictions

AI coding agents must follow these restrictions.

### Do Not

- Rewrite the entire application without approval.
- Change the technology stack without approval.
- Delete existing working functionality unnecessarily.
- Modify database schema without appropriate migrations.
- Expose Supabase service role credentials.
- Use mock data as a replacement for actual database integration in completed features.
- Introduce unnecessary dependencies.
- Duplicate existing components.
- Change business rules without approval.
- Create duplicate monitoring periods for the same project + month + year.
- Mix document deliverables with work-item metrics.
- Implement out-of-scope features without approval.

### Always

- Inspect existing code before modifying it.
- Follow `PRD.md` and `DESIGN.md`.
- Preserve existing functionality.
- Use TypeScript.
- Follow the established component architecture.
- Validate user input.
- Handle errors and loading states.
- Maintain database integrity.
- Explain significant implementation decisions.

---

## 17. Definition of Done

A feature is considered complete when:

- [ ] The implementation follows the PRD.
- [ ] The implementation follows the DATABASE.md schema.
- [ ] The interface follows the design specification.
- [ ] The code follows project conventions.
- [ ] TypeScript errors are resolved.
- [ ] Relevant validation has been performed.
- [ ] Loading, empty, and error states are handled.
- [ ] Database relationships remain consistent and use Prisma correctly.
- [ ] Security requirements are respected.
- [ ] Existing functionality is not unintentionally broken.
- [ ] Implementation results are documented.

---

## 18. Final Development Principle

Build Project Monitor as a practical, maintainable, and reliable application.

Prioritize:

1. Correct business logic.
2. Data integrity.
3. Clear and consistent user experience.
4. Maintainable architecture.
5. Performance and scalability.

Avoid unnecessary complexity.

The objective is not to build the largest possible application, but to build a reliable project monitoring system that makes everyday project and document tracking easier.

**End of Agent Instructions**
