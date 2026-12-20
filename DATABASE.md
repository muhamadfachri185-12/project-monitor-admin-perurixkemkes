# DATABASE.md
# Project Monitor — Database Design

## 1. Overview

Project Monitor is a web-based application designed to manage project monitoring and document deliverables across different SATUSEHAT platforms.

The database is designed to support:

- Project management.
- Platform classification.
- Monthly project monitoring.
- Document deliverable tracking.
- Document PIC assignments.
- Word and PDF document links.
- Project and document status monitoring.
- Personnel management.
- Excel reporting and data export.

### Technology Stack

| Component | Technology |
|---|---|
| Database | PostgreSQL |
| Database Hosting | Supabase |
| ORM | Prisma ORM 7 |
| Authentication | Supabase Auth |
| Backend Database Access | Prisma Client |
| Application | Next.js |

---

## 2. Database Design Principles

The database follows these principles:

1. A project belongs to one SATUSEHAT platform.
2. A project has one primary Project PIC.
3. A project can have multiple monthly monitoring periods.
4. Each monthly monitoring period has its own document deliverables.
5. Document PIC assignments are independent of Project PIC assignments.
6. A document can have multiple PICs.
7. Each document can have a Word link and a PDF link.
8. Project and document statuses use four status options.
9. Historical records must remain available when personnel become inactive.
10. Monthly progress is calculated dynamically from document statuses.

### Supported Platforms

- SATUSEHAT Mobile
- SATUSEHAT Platform
- SATUSEHAT Portal

Platform information is stored at the Project level. Documents inherit their platform through their parent project.

---

## 3. Database Entity Relationship

### 3.1 Entity Relationship Diagram

```text
+----------------------+
|      PERSONNEL       |
+----------------------+
| id                   |
| name                 |
| position             |
| status               |
+----------------------+
      |           |
      |           +---------------------------+
      |                                       |
      v                                       v
+----------------------+              +----------------------+
|       PROJECT        |              |    DOCUMENT_PIC      |
+----------------------+              +----------------------+
| id                   |              | documentId           |
| name                 |              | personnelId          |
| platform             |              +----------------------+
| projectPicId         |                       |
| status               |                       |
| description          |                       |
+----------------------+                       |
      |                                        |
      v                                        |
+----------------------+                       |
|  PROJECT_MONITORING  |                       |
+----------------------+                       |
| id                   |                       |
| projectId            |                       |
| month                |                       |
| year                 |                       |
+----------------------+                       |
      |                                        |
      v                                        |
+----------------------+                       |
|      DOCUMENT        |<----------------------+
+----------------------+
| id                   |
| monitoringId         |
| documentTypeId       |
| name                 |
| wordDocumentUrl      |
| pdfDocumentUrl       |
| status               |
+----------------------+
      |
      v
+----------------------+
|    DOCUMENT_TYPE     |
+----------------------+
| id                   |
| name                 |
| isActive             |
+----------------------+
```

### 3.2 Relationship Summary

| Relationship | Type | Description |
|---|---|---|
| Personnel → Project | One-to-Many | One personnel member can be the primary PIC of multiple projects. |
| Project → ProjectMonitoring | One-to-Many | One project can have multiple monitoring periods. |
| ProjectMonitoring → Document | One-to-Many | One monitoring period can contain multiple documents. |
| DocumentType → Document | One-to-Many | One document type can be assigned to multiple documents. |
| Document → Personnel | Many-to-Many | One document can have multiple PICs. |
| Personnel → DocumentPIC | One-to-Many | One personnel member can be assigned to multiple documents. |

---

## 4. Database Tables

### 4.1 Personnel

Stores personnel information used for Project PIC and Document PIC assignments.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | String | PK | Unique personnel identifier |
| name | String | Required | Personnel name |
| position | String | Required | Personnel position |
| status | PersonnelStatus | Required | ACTIVE / INACTIVE |
| createdAt | DateTime | Default now | Record creation timestamp |
| updatedAt | DateTime | Auto update | Last update timestamp |

**Business Rules:**

- Only ACTIVE personnel can be selected for new assignments.
- INACTIVE personnel cannot receive new assignments.
- Existing assignments remain available as historical records.
- Personnel records should be deactivated instead of deleted.

### 4.2 Project

Stores the main project information.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | String | PK | Unique project identifier |
| name | String | Required | Project name |
| platform | Platform | Required | SATUSEHAT platform |
| projectPicId | String | FK, Required | Primary Project PIC |
| status | ProjectStatus | Required | Project status |
| description | String? | Optional | Project description |
| createdAt | DateTime | Default now | Record creation timestamp |
| updatedAt | DateTime | Auto update | Last update timestamp |

**Business Rules:**

- Each project belongs to exactly one platform.
- Each project has one primary Project PIC.
- A project can have multiple monitoring periods.
- Project status is managed independently of document status.
- Project records remain available for historical reporting.

### 4.3 ProjectMonitoring

Stores monthly monitoring records for each project.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | String | PK | Unique monitoring identifier |
| projectId | String | FK, Required | Parent project |
| month | Int | Required | Monitoring month (1–12) |
| year | Int | Required | Monitoring year |
| createdAt | DateTime | Default now | Record creation timestamp |
| updatedAt | DateTime | Auto update | Last update timestamp |

**Business Rules:**

- Each project can have multiple monitoring periods.
- A project cannot have duplicate monitoring records for the same month and year.
- Each monitoring period maintains its own document records.
- Documents from previous months are not automatically carried over.
- If a document needs to be monitored again in another month, a new document record must be created under that monitoring period.

**Unique Constraint:**

`projectId + month + year`

Example:

| Project | Month | Year |
|---|---|---:|
| Medical Resume | August | 2026 |
| Medical Resume | September | 2026 |
| Medical Resume | October | 2026 |

### 4.4 Document

Stores individual document deliverables.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | String | PK | Unique document identifier |
| monitoringId | String | FK, Required | Parent monitoring period |
| documentTypeId | String | FK, Required | Document type |
| name | String | Required | Document name |
| wordDocumentUrl | String? | Optional | Word document URL |
| pdfDocumentUrl | String? | Optional | PDF document URL |
| status | DocumentStatus | Required | Document completion status |
| createdAt | DateTime | Default now | Record creation timestamp |
| updatedAt | DateTime | Auto update | Last update timestamp |

**Business Rules:**

- Each document belongs to one monthly monitoring period.
- A document can have one Word document link.
- A document can have one PDF document link.
- Both document links are optional.
- A document can exist even if its Word or PDF file is not yet available.
- Document status is independent of other documents in the same project.
- A document marked CARRY_OVER remains associated with its original monitoring period.

### 4.5 DocumentPIC

Stores the many-to-many relationship between documents and personnel.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| documentId | String | PK, FK | Assigned document |
| personnelId | String | PK, FK | Assigned personnel |
| assignedAt | DateTime | Default now | Assignment timestamp |

**Business Rules:**

- One document can have multiple PICs.
- One personnel member can be assigned to multiple documents.
- Document PIC assignments are independent of Project PIC assignments.
- A personnel member becoming inactive does not remove historical assignments.

The combination of `documentId` and `personnelId` must be unique.

### 4.6 DocumentType

Stores document categories used throughout the application.

| Column | Data Type | Constraints | Description |
|---|---|---|---|
| id | String | PK | Unique document type identifier |
| name | String | Unique, Required | Document type name |
| isActive | Boolean | Default true | Whether the type is available |
| createdAt | DateTime | Default now | Record creation timestamp |
| updatedAt | DateTime | Auto update | Last update timestamp |

**Initial Document Types:**

- PRD
- BRD
- TSD
- Testing
- BA
- Release / Deployment
- Laporan
- UAT Report
- Other

Document types can be managed through the Settings page.

---

## 5. Enum Definitions

### Platform

```prisma
enum Platform {
  SATUSEHAT_MOBILE
  SATUSEHAT_PLATFORM
  SATUSEHAT_PORTAL
}
```

### ProjectStatus

```prisma
enum ProjectStatus {
  NOT_STARTED
  IN_PROGRESS
  DONE
  CARRY_OVER
}
```

### PersonnelStatus

```prisma
enum PersonnelStatus {
  ACTIVE
  INACTIVE
}
```

### DocumentStatus

```prisma
enum DocumentStatus {
  NOT_STARTED
  IN_PROGRESS
  DONE
  CARRY_OVER
}
```

### Status Description

| Database Value | Display Label | Description |
|---|---|---|
| NOT_STARTED | Not Started | Work has not started. |
| IN_PROGRESS | In Progress | Work is currently in progress. |
| DONE | Done | Work has been completed. |
| CARRY_OVER | Carry/Over | Work is carried over and requires monitoring or follow-up. |

**Status Rules:**

- `NOT_STARTED`, `IN_PROGRESS`, `DONE`, and `CARRY_OVER` are available for project and document status.
- `CARRY_OVER` is a status label, not an automatic monthly transfer.
- A carried-over document remains associated with its original monitoring period.
- Creating a new monitoring record in another month does not automatically duplicate documents.

---

## 6. Monthly Progress Calculation

Monthly document progress is calculated dynamically based on document statuses within a monitoring period.

### Formula

```text
Monthly Completion Percentage =
(Number of DONE Documents / Total Documents) * 100
```

### Example

| Status | Total |
|---|---:|
| DONE | 15 |
| IN_PROGRESS | 2 |
| NOT_STARTED | 1 |
| CARRY_OVER | 2 |
| Total Documents | 20 |

Calculation:

```text
(15 / 20) * 100 = 75%
```

Monthly completion: **75%**

**Business Rules:**

- Only documents with DONE status count as completed.
- IN_PROGRESS documents do not count as completed.
- NOT_STARTED documents do not count as completed.
- CARRY_OVER documents remain included in the total document count but do not count as completed.
- If there are no documents in a monitoring period, display `N/A` or `No Data`.
- Progress must be calculated from current document records, not stored as a manually maintained percentage.
- Dashboard and reports use the same calculation logic.

---

## 7. Application Data Flow

### 7.1 Project Creation

```text
Create Project
     |
     v
Enter Project Name
     |
     v
Select Platform
     |
     v
Assign Project PIC
     |
     v
Set Project Status
     |
     v
Create Monthly Monitoring Period
     |
     v
Save Project
```

### 7.2 Document Creation

```text
Select Project
     |
     v
Select Monitoring Period
     |
     v
Enter Document Name
     |
     v
Select Document Type
     |
     v
Assign Document PIC(s)
     |
     v
Add Word Document Link (Optional)
     |
     v
Add PDF Document Link (Optional)
     |
     v
Set Document Status
     |
     v
Save Document
```

### 7.3 Document Tracking Data Retrieval

Document Tracking displays information from related tables.

```text
DOCUMENT TRACKING
       |
       +---- Project
       |       |
       |       +---- Platform
       |       +---- Project Name
       |
       +---- ProjectMonitoring
       |       |
       |       +---- Month
       |       +---- Year
       |
       +---- Document
       |       |
       |       +---- Document Name
       |       +---- Document Type
       |       +---- Word Document Link
       |       +---- PDF Document Link
       |       +---- Status
       |
       +---- DocumentPIC
               |
               +---- Personnel
                       |
                       +---- Document PIC
```

Platform, project name, month, and year are retrieved through the document's parent relationships rather than duplicated in the Document table.

---

## 8. Filtering and Excel Export

### 8.1 Projects

The Projects page supports the following filters:

| Filter | Source |
|---|---|
| Search Project | Project.name |
| Platform | Project.platform |
| Month | ProjectMonitoring.month |
| Year | ProjectMonitoring.year |
| Status | Project.status |

The Projects listing displays one row per project monitoring period.

### 8.2 Document Tracking

The Document Tracking page supports:

| Filter | Source |
|---|---|
| Search Document / Project | Document.name / Project.name |
| Platform | Project.platform |
| Month | ProjectMonitoring.month |
| Year | ProjectMonitoring.year |
| Document Type | DocumentType.name |
| Document PIC | Personnel |
| Status | Document.status |

### 8.3 Excel Export

Excel export is supported on both Projects and Document Tracking pages.

**Projects Export Columns:**

1. Platform
2. Project Name
3. Month
4. Year
5. Project PIC
6. Status

**Document Tracking Export Columns:**

1. Platform
2. Project Name
3. Month
4. Year
5. Document Name
6. Document Type
7. Document PIC
8. Word Document Link
9. PDF Document Link
10. Status

**Export Rules:**

- Exported data must respect the currently selected filters.
- All matching records should be included, not only the current pagination page.
- Exported links must retain their original URLs.
- Month values should be displayed as readable month names.
- Empty document links should be exported as blank cells.

---

## 9. Database Indexing and Constraints

| Table | Constraint / Index | Purpose |
|---|---|---|
| Project | Index on platform | Platform filtering |
| Project | Index on status | Project status filtering |
| Project | Index on name | Project search |
| ProjectMonitoring | Unique(projectId, month, year) | Prevent duplicate monitoring periods |
| ProjectMonitoring | Index(month, year) | Monthly and yearly filtering |
| Document | Index(monitoringId) | Retrieve documents by monitoring period |
| Document | Index(status) | Document status filtering |
| Document | Index(documentTypeId) | Document type filtering |
| DocumentPIC | Primary key(documentId, personnelId) | Prevent duplicate PIC assignments |
| DocumentType | Unique(name) | Prevent duplicate document types |

---

## 10. Prisma Schema Reference

The following schema represents the proposed database structure for Prisma ORM 7.

```prisma
generator client {
  provider = "prisma-client"
  output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
}

enum Platform {
  SATUSEHAT_MOBILE
  SATUSEHAT_PLATFORM
  SATUSEHAT_PORTAL
}

enum ProjectStatus {
  NOT_STARTED
  IN_PROGRESS
  DONE
  CARRY_OVER
}

enum PersonnelStatus {
  ACTIVE
  INACTIVE
}

enum DocumentStatus {
  NOT_STARTED
  IN_PROGRESS
  DONE
  CARRY_OVER
}

model Personnel {
  id        String          @id @default(cuid())
  name      String
  position  String
  status    PersonnelStatus @default(ACTIVE)

  projects             Project[]     @relation("ProjectPIC")
  documentAssignments  DocumentPIC[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Project {
  id           String        @id @default(cuid())
  name         String
  platform     Platform
  projectPicId String
  status       ProjectStatus @default(NOT_STARTED)
  description  String?

  projectPic Personnel @relation(
    "ProjectPIC",
    fields: [projectPicId],
    references: [id],
    onDelete: Restrict
  )

  monitoringPeriods ProjectMonitoring[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([platform])
  @@index([status])
  @@index([name])
}

model ProjectMonitoring {
  id        String @id @default(cuid())
  projectId String
  month     Int
  year      Int

  project Project @relation(
    fields: [projectId],
    references: [id],
    onDelete: Restrict
  )

  documents Document[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@unique([projectId, month, year])
  @@index([month, year])
}

model Document {
  id              String         @id @default(cuid())
  monitoringId    String
  documentTypeId  String
  name            String
  wordDocumentUrl String?
  pdfDocumentUrl  String?
  status          DocumentStatus @default(NOT_STARTED)

  monitoring ProjectMonitoring @relation(
    fields: [monitoringId],
    references: [id],
    onDelete: Restrict
  )

  documentType DocumentType @relation(
    fields: [documentTypeId],
    references: [id],
    onDelete: Restrict
  )

  picAssignments DocumentPIC[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([monitoringId])
  @@index([status])
  @@index([documentTypeId])
}

model DocumentPIC {
  documentId  String
  personnelId String

  document Document @relation(
    fields: [documentId],
    references: [id],
    onDelete: Cascade
  )

  personnel Personnel @relation(
    fields: [personnelId],
    references: [id],
    onDelete: Restrict
  )

  assignedAt DateTime @default(now())

  @@id([documentId, personnelId])
  @@index([personnelId])
}

model DocumentType {
  id        String  @id @default(cuid())
  name      String  @unique
  isActive  Boolean @default(true)

  documents Document[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

**Implementation Notes:**

- Prisma 7 datasource connection URLs are configured through `prisma.config.ts`.
- `DATABASE_URL` is used for runtime database connections.
- `DIRECT_URL` is used for database migrations.
- Prisma Client should use the PostgreSQL adapter configured for Prisma 7.
- Database migrations must be managed through Prisma Migrate.
- The schema should be validated before applying migrations.

---

## 11. Authentication and Database Security

Project Monitor uses Supabase Auth for user authentication.

| Component | Responsibility |
|---|---|
| Supabase Auth | User login and session management |
| Next.js Server | Authentication and authorization checks |
| Prisma ORM | Database queries and mutations |
| PostgreSQL | Persistent data storage |

**Security Requirements:**

- Database credentials must never be exposed to the browser.
- Supabase service role keys must remain server-side.
- Server-side routes and Server Actions must validate authenticated sessions.
- All database mutations must be protected by server-side authorization checks.
- Prisma connections using privileged database credentials do not automatically enforce Supabase Row Level Security (RLS).

Since Project Monitor is initially designed for personal use, advanced role management is outside the MVP scope.

---

## 12. MVP Scope and Exclusions

### Included

- Project management.
- Platform classification.
- Monthly monitoring periods.
- Project PIC assignment.
- Project status management.
- Document deliverable management.
- Document PIC assignment.
- Document type management.
- Word and PDF document links.
- Document status management.
- Personnel management.
- Dashboard progress calculation.
- Excel export.

### Excluded from MVP

- Output Besar management.
- Output Tracking module.
- Project Scope management.
- Task management.
- Automatic document carryover between months.
- Approval workflows.
- Reminder and notification systems.
- Advanced role management.
- Real-time collaboration.
- SATUSEHAT API integration.
- Mandatory document file uploads.
- PDF report generation.
- Native mobile application.

---

## 13. Future Improvements

Potential improvements for future versions:

- Direct document file uploads.
- PDF report export.
- Advanced reporting and analytics.
- Document version history.
- Activity logs.
- Automated reminders.
- Project and document progress comparisons across periods.

---

## 14. Final Database Structure

The final MVP database consists of six main entities:

```text
1. Personnel
2. Project
3. ProjectMonitoring
4. Document
5. DocumentPIC
6. DocumentType
```

The core data relationship is:

```text
PERSONNEL
    |
    +-------------------- PROJECT
    |                       |
    |                       v
    |                PROJECT_MONITORING
    |                       |
    |                       v
    |                    DOCUMENT
    |                       |
    |                       +------ DOCUMENT_TYPE
    |                       |
    +-----------------------+
              |
              v
         DOCUMENT_PIC
```

This structure provides a normalized and maintainable foundation for Project Monitor.

It supports multiple platforms, recurring monthly project monitoring, four status options, multiple document PIC assignments, Word and PDF document links, and Excel-based reporting without duplicating project or platform information.
