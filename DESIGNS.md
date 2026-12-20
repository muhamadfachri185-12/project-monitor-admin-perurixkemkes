# Project Monitor — Design Document

**Version:** 1.0  
**Status:** Draft  
**Related Document:** PRD.md  
**Product:** Project Monitor

---

## 1. Design Overview

### 1.1 Purpose

This document defines the user interface (UI), user experience (UX), design system, navigation structure, and interaction patterns for the Project Monitor application.

The application is designed to simplify project monitoring and document tracking by replacing repetitive Excel-based workflows with a centralized web application.

The design should prioritize usability, clarity, efficiency, and consistency.

### 1.2 Design Principles

The application follows these core design principles:

1. **Clarity First** — Display important project information in a clear and understandable format.
2. **Minimal Interaction** — Reduce unnecessary clicks and repetitive data entry.
3. **Data Visibility** — Make project progress, document status, and monthly performance easy to monitor.
4. **Consistency** — Maintain consistent layouts, components, colors, and interaction patterns.
5. **Scalability** — Support an increasing number of projects, outputs, documents, and personnel.
6. **Practicality** — Prioritize functionality over decorative elements.

### 1.3 Target Platform

- Primary platform: Desktop web application.
- Secondary platform: Tablet.
- Mobile platform: Basic responsive support.

The application should be optimized for desktop usage because users primarily work with tables, project information, and document records.

---

## 2. Information Architecture

### 2.1 Application Navigation

The application uses a sidebar navigation layout.

**Main Navigation:**

| Menu              | Description                                  |
| ----------------- | -------------------------------------------- |
| Dashboard         | Overview of project and document progress    |
| Projects          | Manage projects and their activities         |
| Document Tracking | Monitor document deliverables and statuses   |
| Monthly Tracking  | Review monthly progress                      |
| Personnel         | Manage project personnel                     |
| Reports           | Generate and export monitoring reports       |
| Settings          | Manage application preferences               |

### 2.2 Navigation Hierarchy

```text
Project Monitor
│
├── Dashboard
│
├── Projects
│   ├── Project List
│   ├── Create Project
│   └── Project Detail
│       ├── Project Information
│       └── Monitoring Periods
│           └── Period Documents
│
├── Document Tracking
│   ├── Document List
│   ├── Create Document
│   └── Document Detail
│
├── Monthly Tracking
│   ├── Monthly Overview
│   └── Monthly Comparison
│
├── Personnel
│   ├── Personnel List
│   └── Personnel Detail
│
├── Reports
│   ├── Report Overview
│   └── Export Reports
│
└── Settings
```

---

## 3. Global Layout

### 3.1 Main Application Layout

The application uses a dashboard-style layout consisting of:

- **Sidebar:** Primary navigation.
- **Topbar:** Page title, breadcrumbs, and user profile.
- **Main Content:** Page-specific content.
- **Content Container:** Consistent spacing and maximum content width.

### 3.2 Sidebar

The sidebar should remain visible on desktop screens and support a collapsed state.

**Sidebar elements:**

- Application logo and name.
- Navigation menu items.
- Active navigation indicator.
- Collapse/expand button.
- Optional application version at the bottom.

### 3.3 Topbar

The topbar provides contextual information and quick access to common actions.

**Topbar elements:**

- Breadcrumb navigation.
- Current page title.
- User profile menu.
- Optional quick actions depending on the current page.

### 3.4 Layout Behavior

| Screen Size          | Layout Behavior                                                                             |
| -------------------- | ------------------------------------------------------------------------------------------- |
| Desktop (≥ 1280px)   | Expanded sidebar and full-width content                                                     |
| Laptop (1024–1279px) | Collapsible sidebar and adjusted content spacing                                            |
| Tablet (768–1023px)  | Compact sidebar or navigation drawer                                                        |
| Mobile (< 768px)     | Sidebar becomes a navigation drawer; tables may use horizontal scrolling or compact layouts |

---

## 4. Design System

### 4.1 Color Palette

The application uses a neutral interface with blue as the primary accent color.

| Token          | Color     | Usage                                     |
| -------------- | --------- | ----------------------------------------- |
| Primary        | `#2563EB` | Primary buttons, active navigation, links |
| Primary Hover  | `#1D4ED8` | Button hover state                        |
| Background     | `#F8FAFC` | Main application background               |
| Surface        | `#FFFFFF` | Cards, dialogs, tables                    |
| Border         | `#E2E8F0` | Borders and separators                    |
| Text Primary   | `#0F172A` | Main headings and content                 |
| Text Secondary | `#64748B` | Supporting information                    |
| Text Muted     | `#94A3B8` | Placeholder and secondary metadata        |

### 4.2 Status Colors

Document and project statuses should use consistent visual indicators.

| Status      | Color  | Suggested Usage                             |
| ----------- | ------ | ------------------------------------------- |
| Not Started | Gray   | Work that has not started                   |
| In Progress | Blue   | Work currently being processed              |
| Done        | Green  | Completed work                              |
| Carryover   | Orange | Work carried forward from a previous period |

Status indicators should use badges with both text and color. Color must not be the only way to communicate status.

### 4.3 Typography

Recommended typography: **Inter** or a similar modern sans-serif font.

| Element         | Suggested Size | Weight   |
| --------------- | -------------- | -------- |
| Page Title      | 24px           | Semibold |
| Section Title   | 18px           | Semibold |
| Card Title      | 14px           | Medium   |
| Body Text       | 14px           | Regular  |
| Supporting Text | 12px           | Regular  |
| Table Header    | 12px           | Medium   |

### 4.4 Spacing

Use a consistent 4px-based spacing scale.

| Token | Value |
| ----- | ----- |
| XS    | 4px   |
| SM    | 8px   |
| MD    | 12px  |
| LG    | 16px  |
| XL    | 24px  |
| 2XL   | 32px  |
| 3XL   | 48px  |

### 4.5 Border Radius

| Component    | Radius |
| ------------ | ------ |
| Buttons      | 8px    |
| Input Fields | 8px    |
| Cards        | 12px   |
| Dialogs      | 12px   |
| Badges       | 6px    |

### 4.6 Shadows

Use subtle shadows to establish visual hierarchy.

- Cards: Minimal shadow or border.
- Dialogs: Medium shadow.
- Dropdowns: Subtle shadow.
- Sidebar: No prominent shadow.

---

## 5. Core Application Screens

### 5.1 Dashboard Overview

**Purpose:** Provide a quick overview of project performance and document progress.

**Layout Structure:**

1. Page heading and month selector.
2. Summary metric cards.
3. Monthly progress chart.
4. Platform distribution.
5. Document type distribution.
6. Recent project or document activity.

**Summary Metric Cards:**

| Metric             | Description                         |
| ------------------ | ----------------------------------- |
| Total Deliverables | Total number of tracked documents   |
| Done               | Number of completed documents       |
| In Progress        | Number of documents being processed |
| Not Started        | Number of documents not yet started |
| Completion Rate    | Percentage of completed documents   |

**Recommended Visualizations:**

- Monthly progress: Line chart or stacked bar chart.
- Platform distribution: Donut chart.
- Document type distribution: Horizontal bar chart.

**Interactions:**

- Select a reporting month.
- Click metric cards to navigate to filtered document records.
- Hover over charts to display detailed values.
- Navigate to project or document details.

**Design Considerations:**

- Prioritize important metrics above the fold.
- Avoid excessive charts and unnecessary visual elements.
- Clearly display the selected reporting period.
- Use monitoring period data for monthly summaries.

### 5.2 Projects Management

**Purpose:** Manage projects and organize their related monitoring periods.

**Project List Layout:**

- Page title.
- Search input.
- Platform filter.
- Project status filter.
- Add Project button.
- Project data table.

**Project Table Columns:**

| Column                   | Description                           |
| ------------------------ | ------------------------------------- |
| Project Name             | Project title                         |
| Platform                 | SATUSEHAT Mobile, Platform, or Portal |
| Project PIC              | Person responsible for the project    |
| Total Monitoring Periods | Number of month/year periods          |
| Total Documents          | Number of associated documents        |
| Status                   | Overall project status                |
| Actions                  | View, edit, or delete                 |

**Project Detail Page:**

The project detail page should display project information and its associated monitoring periods.

Recommended sections:

- Project Information
- Project Description
- Platform
- Project PIC
- Monitoring Periods (with month/year and document counts)
- Document Summary

**Monitoring Periods Display:**

Each monitoring period should display:

- Month and year.
- Number of documents.
- Completion progress.
- Status breakdown (Not Started, In Progress, Done, Carry Over).
- Quick access to documents.

**Interactions:**

- Create, edit, and delete projects.
- Create and manage monitoring periods (month + year).
- View monitoring period documents and summaries.
- Navigate to document details.

### 5.3 Document Tracking

**Purpose:** Provide a centralized interface for managing and monitoring all project documents.

This is one of the application's most important screens.

**Document List Layout:**

- Page title.
- Search input.
- Filter controls.
- Add Document button.
- Document data table.
- Pagination.

**Recommended Filters:**

- Project
- Platform
- Month
- Year
- Document Type
- Document Status
- PIC


**Document Table Columns:**

| Column        | Description                       |
| ------------- | --------------------------------- |
| Document Name | Document title                    |
| Project       | Associated project                |
| Platform      | Inherited from the parent project |
| Month         | Monitoring month                  |
| Year          | Monitoring year                   |
| Type          | BRD, PRD, TSD, Testing, etc.      |
| PIC(s)        | One or more assigned PICs         |
| Status        | Current document status           |
| Last Updated  | Last modification date            |
| Actions       | View, edit, or delete             |

**Document Form:**

The document form should use a modal dialog or dedicated form page.

Fields:

- Document Name
- Project
- Monitoring Period (Month + Year)
- Document Type
- Document Status
- PICs (multiple selection)
- Word Document Link (optional)
- PDF Document Link (optional)
- Description (optional)

**Dynamic Form Behavior:**

1. User selects a project.
2. The application loads the available monitoring periods for that project.
3. User selects a monitoring period (month + year).
4. The application displays a button to create a new period if needed.
5. Platform is automatically inherited from the project and displayed.
6. User selects document type and status.
7. User selects one or more active personnel as PICs.
8. User enters document information and saves the record.

**Important Design Considerations:**

- Platform should not be manually entered for every document.
- PICs are multiple and independent (not inherited from outputs).
- The inherited platform should remain visible in the form or document detail.
- Provide clear validation messages.
- Avoid unnecessary form fields.
- Allow users to create new monitoring periods inline if needed.

### 5.4 Monthly Tracking

**Purpose:** Monitor document progress across reporting periods.

**Main Layout:**

- Page title.
- Month and year selector.
- Monthly summary cards.
- Document status summary.
- Document type breakdown.
- Platform breakdown.
- Monthly comparison section.

**Monthly Summary Table:**

| Type      | Not Started | In Progress | Done | Total |
| --------- | ----------: | ----------: | ---: | ----: |
| BRD       |           5 |           2 |    6 |    13 |
| PRD       |           5 |           3 |    6 |    14 |
| TSD       |           7 |           0 |    4 |    11 |
| Testing   |          18 |           0 |   30 |    48 |

The figures above are illustrative examples of the table structure.

**Monthly Tracking Features:**

Users should be able to:

1. Select a reporting month and year.
2. View automatically calculated monthly summaries.
3. Compare two reporting periods side-by-side.
4. Review category-level and platform-level breakdowns.

**Design Requirements:**

- Clearly display the selected reporting period.
- Display current data calculated from monitoring periods.
- Prevent accidental data changes.
- Provide access to historical monthly details.

### 5.5 Personnel Management

**Purpose:** Manage personnel information used for project and document ownership.

**Personnel List Columns:**

| Column            | Description                 |
| ----------------- | --------------------------- |
| Name              | Personnel name              |
| Position          | Job title or role           |
| Status            | Active or Inactive          |
| Assigned Projects | Number of assigned projects |
| Actions           | View, edit, or deactivate   |

**Personnel Form Fields:**

- Full Name
- Position
- Active/Inactive Status

**Design Considerations:**

- Only active personnel should appear in new PIC selection fields.
- Existing historical records must preserve their original personnel references.
- Deactivation should not delete historical assignments.

### 5.6 Reports and Export

**Purpose:** Allow users to generate monitoring reports and export data.

**Main Components:**

- Reporting period selector.
- Project filter.
- Platform filter.
- Document category filter.
- Document status filter.
- Preview report button.
- Export to Excel button.

**Report Preview:**

The preview should display:

- Reporting period.
- Project summary.
- Platform summary.
- Category breakdown.
- Document status breakdown.
- Completion percentage.

**Export Requirements:**

- Export data based on selected filters.
- Ensure exported figures match the displayed report.
- Use clear column headers.
- Preserve readable date and status formats.
- Excel is the primary export format for the MVP.

---

## 6. Reusable UI Components

The application should use reusable components to maintain consistency and reduce implementation complexity.

| Component          | Purpose                                  |
| ------------------ | ---------------------------------------- |
| AppSidebar         | Main application navigation              |
| AppHeader          | Page heading and user profile            |
| PageHeader         | Page title, description, and actions     |
| MetricCard         | Display dashboard metrics                |
| StatusBadge        | Display document and project statuses    |
| SearchInput        | Search records                           |
| FilterDropdown     | Filter table data                        |
| DataTable          | Display structured records               |
| Pagination         | Navigate between table pages             |
| FormDialog         | Create and edit records                  |
| ConfirmationDialog | Confirm destructive or important actions |
| EmptyState         | Display empty data states                |
| LoadingState       | Display loading indicators               |
| ErrorState         | Display error messages                   |
| DateMonthPicker    | Select reporting month                   |
| ChartCard          | Display dashboard charts                 |
| ExportButton       | Trigger report exports                   |

---

## 7. Interaction Patterns

### 7.1 Buttons

Use consistent button variants.

| Variant     | Usage                                     |
| ----------- | ----------------------------------------- |
| Primary     | Main actions such as Add Project or Save  |
| Secondary   | Supporting actions such as Cancel         |
| Outline     | Less prominent actions                    |
| Destructive | Delete or permanently remove records      |
| Ghost       | Icon actions and lightweight interactions |

### 7.2 Forms

Form behavior should follow these principles:

- Use clear labels.
- Mark required fields.
- Provide inline validation.
- Preserve user input when validation fails.
- Disable submission while saving.
- Display success or error feedback after submission.

### 7.3 Dialogs

Dialogs should be used for simple create and edit workflows.

Recommended dialog structure:

1. Dialog title.
2. Short description.
3. Form fields.
4. Cancel button.
5. Primary action button.

For complex forms, use a dedicated page instead of an oversized dialog.

### 7.4 Tables

All data tables should support:

- Search.
- Filtering.
- Pagination.
- Sorting where applicable.
- Clear status indicators.
- Consistent empty states.
- Responsive behavior.

### 7.5 Notifications

Use toast notifications for successful or failed actions.

Examples:

- Project created successfully.
- Document updated successfully.
- Snapshot created successfully.
- Failed to save document.
- Personnel status updated successfully.

### 7.6 Confirmation Dialogs

Require confirmation before:

- Deleting a project.
- Deleting an output.
- Deleting a document.
- Creating a monthly snapshot.
- Performing other irreversible operations.

---

## 8. Data Visualization Guidelines

Charts should help users understand project progress rather than simply decorate the dashboard.

### 8.1 Monthly Progress Chart

Recommended chart: Stacked bar chart.

Data series:

- Not Started
- In Progress
- Done

X-axis: Reporting month.

Y-axis: Number of documents.

### 8.2 Platform Distribution

Recommended chart: Donut chart.

Categories:

- SATUSEHAT Mobile (SSM)
- SATUSEHAT Platform
- SATUSEHAT Portal

### 8.3 Document Category Distribution

Recommended chart: Horizontal bar chart.

Categories:

- BRD
- PRD
- TSD
- Testing
- Release/Deployment
- BA
- Laporan
- UAT Report
- Other

### 8.4 Chart Interaction

- Display tooltips on hover.
- Include clear legends.
- Display values where practical.
- Use consistent status colors.
- Avoid misleading scales.
- Provide an accessible alternative to chart-only information.

---

## 9. Responsive Design

### 9.1 Desktop

Desktop is the primary design target.

- Expanded sidebar.
- Multi-column metric cards.
- Full-width data tables.
- Charts displayed in a grid.
- Dialogs centered on the screen.

### 9.2 Tablet

- Collapsible sidebar.
- Adjusted metric card grid.
- Responsive chart layout.
- Tables may use horizontal scrolling.

### 9.3 Mobile

- Navigation drawer.
- Single-column metric cards.
- Stacked chart layout.
- Compact forms.
- Tables use horizontal scrolling or alternative compact record layouts.

Core functions should remain accessible on smaller screens.

---

## 10. Accessibility

The application should follow basic accessibility principles.

Requirements:

- Use readable color contrast.
- Provide labels for all form inputs.
- Support keyboard navigation.
- Provide visible focus indicators.
- Use semantic HTML elements.
- Do not communicate status through color alone.
- Provide descriptive labels for icon-only buttons.
- Ensure dialogs can be operated using a keyboard.

---

## 11. Loading, Empty, and Error States

Every data-driven screen should account for loading, empty, and error conditions.

### 11.1 Loading State

- Display skeleton components for dashboard cards and tables.
- Avoid abrupt layout changes.
- Disable duplicate submissions while requests are processing.

### 11.2 Empty State

Examples:

- No projects found.
- No documents available.
- No monthly snapshots found.
- No personnel records found.

Each empty state should include a short explanation and a relevant action when applicable.

### 11.3 Error State

- Display understandable error messages.
- Provide a retry action when appropriate.
- Avoid exposing technical error details to end users.
- Preserve form input when possible.

---

## 12. Technical Design Considerations

### 12.1 Frontend Technology

The application is expected to use:

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts

### 12.2 Backend and Data Services

The application is expected to use:

- Supabase
- PostgreSQL
- Supabase Authentication
- Row Level Security (RLS)

### 12.3 Component Architecture

Recommended frontend structure:

```text
src/
├── app/
│   ├── dashboard/
│   ├── projects/
│   ├── documents/
│   ├── monthly-tracking/
│   ├── personnel/
│   ├── reports/
│   └── settings/
│
├── components/
│   ├── layout/
│   ├── ui/
│   ├── tables/
│   ├── charts/
│   ├── forms/
│   └── shared/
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
│   └── constants/
│
└── types/
```

### 12.4 Design and Data Consistency

The frontend must reflect the relationships defined in the PRD:

- A project belongs to one platform in the MVP.
- A project has one primary PIC.
- A project can contain multiple monitoring periods (month + year).
- Each monitoring period is unique per project.
- Each document belongs to one monitoring period.
- Document platform is inherited from its parent project through the monitoring period.
- Documents can have multiple PICs assigned through a many-to-many relationship.
- Historical data is preserved through the monitoring period structure.

---

## 13. MVP Design Priorities

The design and implementation should follow this priority order.

| Priority | Screen / Feature   | Description                                |
| -------- | ------------------ | ------------------------------------------ |
| P1       | Application Layout | Sidebar, topbar, navigation                |
| P1       | Dashboard          | Summary cards and progress overview        |
| P1       | Projects           | Project list, create, edit, and detail     |
| P1       | Monitoring Periods | Period management and document organization|
| P1       | Document Tracking  | Document list, forms, filters, and details |
| P1       | Personnel          | Personnel management                       |
| P2       | Monthly Tracking   | Monthly summaries and progress calculation |
| P2       | Reports            | Report preview and Excel export            |
| P3       | Monthly Comparison | Compare historical reporting periods       |
| P3       | Advanced Dashboard | Additional charts and analytics            |

---

## 14. Design Acceptance Criteria

The design is considered ready for implementation when:

- [ ] The application has a consistent sidebar and topbar layout.
- [ ] All primary navigation items are defined.
- [ ] Dashboard metrics and chart layouts are defined.
- [ ] Project and monitoring period management screens are defined.
- [ ] Document Tracking supports the required fields and filters.
- [ ] Platform inheritance is reflected in the document form.
- [ ] Multiple PIC assignment is reflected in document details.
- [ ] Monthly Tracking supports progress calculation and comparison.
- [ ] Personnel management supports active and inactive states.
- [ ] Reports support filtering and Excel export with Word/PDF links.
- [ ] Reusable UI components are identified.
- [ ] Loading, empty, and error states are defined.
- [ ] Responsive behavior is specified.
- [ ] Accessibility requirements are considered.

---

## 15. Future Design Enhancements

The following enhancements may be considered after the MVP:

- Advanced project analytics.
- Customizable dashboard widgets.
- Bulk document updates.
- Bulk import from Excel.
- Document version history with comparison.
- Advanced comparison between reporting periods with trend analysis.
- Dark mode.
- More advanced report customization.
- Automated notifications and reminders.

These enhancements are not required for the initial MVP.

---

**End of Design Document**
