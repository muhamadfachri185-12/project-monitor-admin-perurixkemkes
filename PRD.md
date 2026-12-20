# Product Requirements Document (PRD)

# Project Monitor

- **Document version:** 1.1
- **Status:** Updated Requirements
- **Product type:** Personal project and document monitoring web application
- **Primary owner:** Individual user
- **Primary language:** English for technical identifiers; Indonesian-ready UI copy

---

## 1. Overview

Project Monitor is a personal web application for recording, managing, and monitoring project activities and their associated document deliverables across monthly monitoring periods.

The application is designed to replace repetitive monthly spreadsheet updates with a structured interface and centralized data management.

The application focuses on three SATUSEHAT work areas:

- SATUSEHAT Mobile (SSM)
- SATUSEHAT Platform
- SATUSEHAT Portal

The product is intentionally lightweight. It is not a full project-management suite. Its primary value is reliable document tracking across monthly periods, clear ownership through multiple PIC assignments, and convenient reporting.

### Product Principles

1. **Fast Data Entry:** Users should be able to create and update records without navigating complex workflows.
2. **One Source of Truth:** Current project and document information is maintained in one place.
3. **Monthly Period Tracking:** Documents are organized by monthly monitoring periods within each project.
4. **Clear Ownership:** Every project has a PIC/Owner, and documents can have multiple assigned PICs.
5. **Platform Visibility:** Every tracked document must clearly indicate whether it belongs to SSM, SATUSEHAT Platform, or SATUSEHAT Portal.
6. **Simple by Default:** Avoid features that do not directly support monitoring and reporting.

---

## 2. Problem Statement

The current monitoring process relies on manually reviewing multiple Excel sheets and compiling monthly counts. This creates several problems:

- Updating and consolidating data from multiple sheets is repetitive and time-consuming.
- It is difficult to quickly identify the current status of each document across different months.
- Monthly totals and percentages require manual calculation and can become inconsistent.
- Historical monthly status can be overwritten or become difficult to reconstruct.
- Ownership of documents may not be visible alongside document details.
- Identifying which SATUSEHAT platform a document belongs to requires additional checking.
- Finding a document or its source link requires navigating spreadsheets or separate folders.

Project Monitor addresses these issues by centralizing project, platform, monthly monitoring periods, personnel, and document data.

---

## 3. Target Users

### Primary User

**Individual Project/Document Monitor**

A single user who maintains project activities, manages output ownership, updates document statuses, reviews monthly progress, and prepares reports.

### Future-Compatible Users

The data model should not prevent future access by additional users. However, multi-user collaboration, granular roles, and team workflows are not part of the initial release.

---

## 4. User Flow

### 4.1 Initial Setup

1. User signs in.
2. User verifies the available platform master data.
3. User adds personnel to the personnel master.
4. User creates a project/activity.
5. User selects the associated platform.
6. User assigns a project PIC/Owner.
7. User defines the project status.
8. User creates a monthly monitoring period for the project.
9. User adds documents under the monitoring period.
10. User assigns one or more PICs to each document.

### 4.2 Daily Project and Document Monitoring

1. User opens Project & Activities or Document Tracking.
2. User searches or filters records by platform, project, month, year, document type, PIC, or status.
3. User opens a project or document.
4. User updates the relevant information, such as status, document URL, or project status.
5. The application validates and saves the changes.
6. Dashboard summaries reflect the latest current data.

### 4.3 Monthly Tracking and Reporting

1. User opens Monthly Tracking or Dashboard.
2. User selects the reporting month and year.
3. The application displays an automatic summary by status, document type, and platform from existing monitoring periods.
4. User reviews the monthly data.
5. User compares the selected month with another available month.
6. Monthly progress is calculated dynamically from document statuses within each monitoring period.

### 4.4 Reporting

1. User opens Reports.
2. User selects a reporting month and optional filters.
3. User previews summary totals and supporting detail rows.
4. User exports the report to Excel.
5. PDF export may be implemented as an additional feature.
6. Exported figures must match the selected source data and filters.

---

## 5. Core Features

### 5.1 Dashboard Overview

**Priority: Required**

**Purpose:** Provide a quick overview of project deliverables and their current progress.

#### Requirements

- Display total outputs/deliverables.
- Display the number of Done deliverables.
- Display the number of In Progress deliverables.
- Display the number of Not Started deliverables.
- Display the overall completion percentage.
- Display a monthly progress chart.
- Display output/deliverable distribution by platform.
- Display output/deliverable distribution by document category.
- Allow users to navigate from dashboard summaries to corresponding filtered records.
- Clearly distinguish current data from saved monthly snapshot data.

#### Dashboard Metrics

| Metric                | Description                                                                   |
| --------------------- | ----------------------------------------------------------------------------- |
| Total Deliverables    | Total number of tracked deliverable/document records                          |
| Done                  | Number of completed deliverables                                              |
| In Progress           | Number of deliverables currently being worked on                              |
| Not Started           | Number of deliverables that have not started                                  |
| Completion Percentage | Percentage of Done deliverables against total deliverables                    |
| Monthly Progress      | Progress trend based on saved monthly snapshots                               |
| Platform Distribution | Deliverable distribution across SSM, SATUSEHAT Platform, and SATUSEHAT Portal |
| Category Distribution | Deliverable distribution across document categories                           |

#### Calculation Rules

- Total deliverables = number of tracked document/deliverable records within the selected filters.
- Completion percentage = Done / Total Deliverables × 100%.
- If the total is zero, the completion percentage must display 0%.
- Carryover, if enabled, is treated as a separate status and must not be counted as Done, In Progress, or Not Started.
- Dashboard totals, charts, and distribution figures must use consistent data definitions.
- Monthly progress charts must use saved snapshots rather than reconstructing historical data from current document statuses.

---

### 5.2 Projects & Activities

**Priority: Required**

**Purpose:** Organize project activities based on their associated SATUSEHAT platform, ownership, and status.

#### Requirements

- Create, view, edit, archive, and search projects/activities.
- Associate each project/activity with one platform.
- Store project/activity name.
- Store a short project description.
- Assign one PIC/Owner to each project.
- Store project status (Not Started, In Progress, Done, Carry Over).
- Display the monthly monitoring periods belonging to each project.
- Display the associated platform clearly.
- Allow users to filter projects by platform, PIC/Owner, and project status.

#### Project Information

| Field        | Description                                   |
| ------------ | --------------------------------------------- |
| Project Name | Name of the project/activity                  |
| Platform     | SSM, SATUSEHAT Platform, or SATUSEHAT Portal  |
| Description  | Short description of the project              |
| PIC/Owner    | Responsible person for the project            |
| Status       | Not Started, In Progress, Done, or Carry Over |

#### Platform Master

The application must provide a platform master containing:

- SATUSEHAT Mobile (SSM)
- SATUSEHAT Platform
- SATUSEHAT Portal

Platform selection must use predefined master records rather than free-text input.

#### Business Rules

- Each project must be associated with one platform in the initial release.
- Each project must have one primary PIC/Owner.
- PIC/Owner must be selected from active personnel.
- Project status is independent of document statuses.
- Projects remain accessible for historical reference.
- Projects with associated monitoring periods or documents should be preserved rather than permanently deleted.

---

### 5.3 Project Monthly Monitoring Periods

**Priority: Required**

**Purpose:** Organize document tracking within specific monthly periods for each project.

#### Requirements

- Create, view, edit monthly monitoring periods under a project.
- Store month (1-12) and year for each monitoring period.
- Display all monitoring periods belonging to a project.
- Display the parent project and its associated platform.
- Maintain historical monitoring data when personnel are deactivated.
- Prevent duplicate monitoring periods for the same project, month, and year.

#### Business Rules

- One project can have multiple monitoring periods.
- One monitoring period belongs to exactly one project.
- Each monitoring period is identified by project + month + year (must be unique).
- Documents belong to a specific monitoring period.
- The monitoring period inherits its platform from its parent project.
- Documents from previous months are not automatically carried over to new periods.

---

### 5.4 Document Tracking

**Priority: Required**

**Purpose:** Maintain document information, platform identification, ownership, and document status across monthly monitoring periods.

Document Tracking is one of the main features of Project Monitor.

#### Requirements

The application must allow users to:

- Create, view, edit, archive, and search documents.
- Associate each document with one monitoring period.
- Display the associated project/activity.
- Display the associated platform.
- Display the monitoring month and year.
- Display the document name.
- Display the document type.
- Display the document status.
- Display multiple PICs assigned to the document.
- Store an optional Word document URL.
- Store an optional PDF document URL.
- Display the last updated date.
- Filter documents by platform, project, month, year, PIC, document type, and status.
- Validate document URLs before saving.
- Open document URLs directly from the application.

#### Document Information

| Field             | Description                                   |
| ----------------- | --------------------------------------------- |
| Platform          | SSM, SATUSEHAT Platform, or SATUSEHAT Portal  |
| Project/Activity  | Parent project associated with the document   |
| Month             | Monitoring month (1-12)                       |
| Year              | Monitoring year                               |
| Document Name     | Name of the tracked document                  |
| Document Type     | BRD, PRD, TSD, Testing, BA, etc.              |
| Status            | Not Started, In Progress, Done, or Carry Over |
| PIC(s)            | Multiple PICs can be assigned per document    |
| Word Document URL | Link to the Word document                     |
| PDF Document URL  | Link to the PDF document                      |
| Last Updated      | Date and time of the latest relevant update   |

#### Initial Document Types

- PRD
- BRD
- TSD
- Testing
- BA
- Release / Deployment
- Laporan
- UAT Report
- Other

#### Initial Document Statuses

- Not Started
- In Progress
- Done
- Carryover

#### Platform Identification Rules

Platform identification is mandatory in Document Tracking.

The application must clearly identify whether a document belongs to:

- SATUSEHAT Mobile (SSM)
- SATUSEHAT Platform
- SATUSEHAT Portal

To avoid duplicate data entry:

1. The platform is selected when creating a project.
2. Each monitoring period belongs to a project.
3. Each document belongs to a monitoring period.
4. The document automatically inherits the platform from its parent project through the monitoring period.
5. The platform must be visible in the Document Tracking table and document detail view.

Users should not need to manually select the platform again when creating each document.

#### PIC/Owner Rules

- Documents can have multiple PICs assigned through the DocumentPIC relationship.
- One document can have multiple PICs; one personnel member can be assigned to multiple documents.
- PICs must be selected from active personnel.
- The assigned PICs must be visible in Document Tracking.
- Personnel becoming inactive does not remove historical PIC assignments.

#### Additional Behavior

- Last Updated must be refreshed when relevant document information changes.
- Users can search by project name or document name.
- Users can sort records by document name or last updated date.
- Long document lists must support pagination.
- Documents remain available for historical reference.
- A document marked CARRY_OVER remains associated with its original monitoring period.

---

### 5.5 Monthly Tracking and Progress Calculation

**Priority: Required**

**Purpose:** Provide reliable monthly reporting calculated dynamically from monitoring periods.

#### Requirements

- Allow users to select a reporting month and year.
- Automatically calculate monthly summaries by document status from ProjectMonitoring records.
- Automatically calculate monthly summaries by document type.
- Automatically calculate monthly summaries by platform.
- Display total deliverables for the selected month.
- Display completion percentages.
- Support month-over-month comparison.
- Monthly progress is calculated dynamically from current document statuses within monitoring periods.

#### Monthly Summary

The application must provide:

| Summary               | Description                                         |
| --------------------- | --------------------------------------------------- |
| Total Deliverables    | Total tracked deliverables for the reporting period |
| Done                  | Number of completed deliverables                    |
| In Progress           | Number of ongoing deliverables                      |
| Not Started           | Number of deliverables that have not started        |
| Carry Over            | Number of deliverables carried over, if applicable  |
| Document Type Summary | Deliverable count by document type                  |
| Platform Summary      | Deliverable count by SATUSEHAT platform             |
| Completion Percentage | Percentage of completed deliverables                |

#### Monthly Calculation Behavior

- User selects a reporting month and year.
- The application retrieves all monitoring periods matching the selected month and year.
- The application displays the corresponding monthly summary calculated from document statuses.
- Monthly totals are calculated dynamically from current document records.
- Progress must be calculated from current document records, not stored as a manually maintained percentage.
- Dashboard and reports use the same calculation logic.

#### Historical Comparison

Users must be able to compare two reporting periods.

Comparison may include:

- Total deliverables.
- Done count.
- In Progress count.
- Not Started count.
- Carry Over count.
- Completion percentage.
- Distribution by platform.
- Distribution by document type.

Historical comparisons retrieve monitoring periods from the selected months and calculate metrics from their associated documents.

Changes in deliverable totals between months must not automatically be interpreted as performance improvement or deterioration because the scope of work may differ between reporting periods.

---

### 5.6 Master Personnel

**Priority: Required**

**Purpose:** Maintain personnel records used for project ownership and output PIC assignments.

#### Requirements

- Create, view, edit, search, and deactivate personnel.
- Store personnel name.
- Store personnel position/title.
- Store active/inactive status.
- Provide personnel records as dropdown options when selecting PIC/Owner.
- Only active personnel may be selected for new assignments.
- Deactivated personnel must remain visible in historical records.
- Existing ownership references must not be deleted when personnel are deactivated.

#### Personnel Information

| Field    | Description                     |
| -------- | ------------------------------- |
| Name     | Personnel full name             |
| Position | Personnel position or job title |
| Status   | Active or Inactive              |

#### Usage

Master personnel data is used in:

- Project PIC/Owner selection.
- Document PIC assignments (multiple per document).
- Project detail views.
- Document Tracking.
- Monthly monitoring records.
- Reports and exports.

---

### 5.7 Reports and Export

**Priority: Recommended**

**Purpose:** Generate structured reports without manually consolidating multiple spreadsheets.

#### Requirements

- Export reports to Excel (.xlsx).
- Support PDF export as an additional reporting option.
- Provide summary reports by platform.
- Provide summary reports by document category.
- Provide monthly status summaries.
- Support filters by reporting month, platform, project, PIC, category, and status.
- Display summary totals and supporting detail rows.
- Provide a report preview before export.
- Ensure exported figures match the report preview.

#### Export Behavior

- Excel is the primary export format for the initial release.
- PDF may be implemented after the initial release.
- Exported reports must follow the selected filters.
- Historical reports must calculate from the selected monitoring periods.
- Reports must clearly display platform information.
- Reports must display Word and PDF document links.
- Summary totals and detail rows must reconcile.

---

### 5.8 Shared UX Capabilities

The application should provide:

- Search functionality.
- Clear filter controls.
- Reset-filter action.
- Sorting for relevant tables.
- Pagination for long lists.
- Empty states when no records are available.
- Loading states during data retrieval.
- Error messages when operations fail.
- Toast feedback for successful or unsuccessful operations.
- Confirmation dialogs before destructive actions.
- Responsive navigation and table layouts.

---

## 6. Out of Scope

The initial release will not include:

- Task management or task assignment.
- Daily task tracking or subtasks.
- Due-date reminders, push notifications, or scheduled alerts.
- Priority, blocker, or follow-up management.
- Approval workflows or digital signatures.
- Complex organization, department, or team management.
- Multi-role access control (Admin, PM, Writer, Viewer).
- Real-time collaborative editing.
- Direct integrations with SATUSEHAT APIs.
- Automatic reading or parsing of external documents.
- Built-in document editor or file versioning system.
- Mandatory file upload/storage; a document URL is sufficient initially.
- Native mobile application.
- Advanced BI or custom report builder.

Authentication and owner-level database security are still required even though multi-role management is out of scope.

---

## 7. Acceptance Criteria

### 7.1 Setup and Access

- [ ] An authenticated owner can access the application.
- [ ] Unauthenticated requests to protected application pages are redirected to sign-in.
- [ ] Database access is protected by Row Level Security.
- [ ] No Supabase secret/service-role key is exposed to the browser.

### 7.2 Master Data

- [ ] User can create and edit platform records.
- [ ] The platform master contains SSM, SATUSEHAT Platform, and SATUSEHAT Portal.
- [ ] User can create, edit, search, and deactivate personnel.
- [ ] Inactive personnel cannot be selected for new PIC/Owner assignments.
- [ ] Existing ownership references remain readable after personnel deactivation.

### 7.3 Projects and Monthly Monitoring

- [ ] User can create and edit a project/activity.
- [ ] Each project must be associated with one platform.
- [ ] Each project must have a name and short description.
- [ ] Each project must have one PIC/Owner.
- [ ] Each project can store a status (Not Started, In Progress, Done, Carry Over).
- [ ] User can create multiple monitoring periods under a project.
- [ ] Each monitoring period must have a unique month and year per project.
- [ ] PIC selection only offers active personnel.
- [ ] Project detail displays its monitoring periods and ownership information.

### 7.4 Document Tracking

- [ ] User can create and edit a document linked to one monitoring period.
- [ ] Document name, month, and year are displayed.
- [ ] Document type and status use predefined values.
- [ ] The associated project is displayed.
- [ ] Platform information is clearly displayed in the Document Tracking table and detail view.
- [ ] Platform is inherited from the parent project through the monitoring period.
- [ ] User does not need to manually select the platform for every document.
- [ ] Multiple PICs can be assigned to a document.
- [ ] Word document URL and PDF document URL can be saved and opened from the UI.
- [ ] Last updated date is displayed.
- [ ] User can filter documents by platform, project, month, year, PIC, document type, and status.
- [ ] Current document updates are reflected in dashboard summaries.

### 7.5 Monitoring Dashboard

- [ ] Dashboard displays total documents for the selected month and year.
- [ ] Dashboard displays document counts by status: Not Started, In Progress, Done, and Carry Over.
- [ ] Dashboard calculates completion percentage automatically.
- [ ] Dashboard displays document distribution by document type (PRD, BRD, TSD, etc.).
- [ ] Dashboard displays document distribution by platform.
- [ ] Dashboard displays a document table based on the selected filters.
- [ ] Users can filter documents by month and year.
- [ ] Users can filter documents by platform: All, SATUSEHAT Platform, SATUSEHAT Portal, SATUSEHAT Mobile.
- [ ] Users can filter documents by document type.
- [ ] Users can filter documents by status.
- [ ] Clicking a status count in the document type breakdown filters the document table accordingly.

### 7.6 Monthly Progress

- [ ] Monthly progress is calculated dynamically from document statuses.
- [ ] Users can view monitoring data for different months and years.
- [ ] Monthly progress charts display document status trends across months.
- [ ] Users can compare document progress between selected months.

### 7.7 Master Personnel

- [ ] User can create, edit, search, and deactivate personnel.
- [ ] Personnel records contain name, position, and status.
- [ ] Active personnel are available in PIC/Owner dropdowns.
- [ ] Inactive personnel are excluded from new assignments.
- [ ] Historical personnel references remain readable.

### 7.8 Reports and Export

- [ ] User can export reports to Excel.
- [ ] Reports support summaries by platform.
- [ ] Reports support summaries by document type.
- [ ] Reports support monthly status summaries.
- [ ] Export filters match the report preview filters.
- [ ] Exported totals reconcile with preview totals.
- [ ] Platform information is included in exported details.
- [ ] Word and PDF document links are included in exported details.

### 7.9 UX and Reliability

- [ ] Every data form provides validation feedback.
- [ ] Tables provide loading, empty, and error states.
- [ ] Destructive actions require confirmation.
- [ ] Main workflows are usable at desktop and tablet widths.
- [ ] Core views remain usable on mobile screens.

---

## 8. Success Metrics

Initial targets are product goals and should be measured after baseline usage is available.

| Metric                         |                                    Initial Target | Measurement                                  |
| ------------------------------ | ------------------------------------------------: | -------------------------------------------- |
| Monthly recap preparation time |                            Reduce by at least 50% | Compare time spent before and after adoption |
| Document status lookup         |               Under 30 seconds for a known record | Usability test                               |
| Monthly snapshot completeness  |                  100% of required fields captured | Snapshot validation                          |
| Export reconciliation          |             100% match between preview and export | Automated/manual reconciliation              |
| Duplicate manual data entry    |                                 Reduce materially | Review monthly input process                 |
| Historical integrity           |           0 unintended changes to saved snapshots | Automated tests and audit checks             |
| Platform identification        | 100% of tracked documents have a visible platform | Data validation                              |

Success is achieved when the user can maintain project and document records, identify their associated platform, save monthly snapshots, and produce reconciled reports without manually consolidating multiple spreadsheets.

---

## 9. Initial Development Priorities

### MVP — Required for Initial Release

1. Authentication and protected application access.
2. Master platform (enum-based).
3. Master personnel.
4. Master document types.
5. Projects & Activities.
6. Project PIC/Owner assignment.
7. Project status management.
8. Project Monthly Monitoring periods.
9. Document Tracking with platform identification and multiple PICs.
10. Dashboard Overview.
11. Monthly Tracking calculated dynamically from monitoring periods.
12. Basic Excel export with Word and PDF links.

### Recommended Enhancements

- PDF export.
- Excel data import.
- Monitoring period duplication to simplify data entry.
- More detailed document status history.
- Document version history.
- Activity logs.

---

## 10. Assumptions and Product Decisions

1. The application is initially used by one owner account.
2. Each project is associated with one platform in the initial release.
3. Each project has one primary PIC/Owner.
4. Each monitoring period belongs to one project and is identified by month + year.
5. Each document belongs to one monitoring period.
6. Documents can have multiple PICs assigned through the DocumentPIC many-to-many relationship.
7. Documents inherit platform information from their parent project through monitoring periods.
8. Document types and statuses use predefined values.
9. Carry Over is a status option that marks a document as carried over within its original monitoring period.
10. Monthly progress is calculated dynamically from document statuses within monitoring periods.
11. Excel is the primary export format for the initial release.
12. PDF export is recommended but not a release blocker.
13. The application replaces the monitoring and reporting process, not the original document storage location.
14. Document URLs (Word and PDF) are sufficient for the initial release; mandatory file uploads are not required.
15. Dashboard deliverable counts refer to tracked document records across all monitoring periods.

---

## 11. Data Relationship Summary

The initial data model follows these relationships:

- One platform enum can be assigned to multiple projects.
- One project belongs to one platform.
- One project has one primary PIC/Owner.
- One project can have multiple monitoring periods.
- One monitoring period belongs to one project.
- One monitoring period is uniquely identified by project + month + year.
- One monitoring period can have multiple documents.
- One document belongs to one monitoring period.
- One document can have multiple PICs (many-to-many through DocumentPIC).
- One personnel member can be assigned to multiple documents.
- A document inherits its platform from the parent project through the monitoring period.
- Document types are managed through the DocumentType master table.

This structure ensures that platform and ownership information can be consistently displayed across Project & Activities, Document Tracking, Dashboard, Monthly Tracking, and Reports.

---

**End of Document**
