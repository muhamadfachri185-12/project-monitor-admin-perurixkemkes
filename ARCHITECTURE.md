# Project Monitor — System Architecture

**Version:** 1.0  
**Status:** Draft  
**Project:** Project Monitor  
**Related Documents:** `PRD.md`, `DESIGN.md`, `AGENTS.md`

---

## 1. Architecture Overview

### 1.1 Purpose

This document describes the technical architecture of Project Monitor, including its application structure, frontend architecture, backend services, database design, data relationships, security, and deployment strategy.

The objective is to establish a maintainable and scalable foundation for the application while keeping the implementation practical for a personal project monitoring system.

### 1.2 Architecture Goals

The architecture should prioritize:

1. **Maintainability** — Keep the codebase organized and easy to modify.
2. **Data Integrity** — Maintain accurate relationships between projects, outputs, documents, and personnel.
3. **Security** — Protect application data through authentication and database access policies.
4. **Scalability** — Support additional projects, documents, and reporting periods.
5. **Simplicity** — Avoid unnecessary infrastructure and architectural complexity.
6. **Consistency** — Ensure frontend calculations and backend data remain aligned.

### 1.3 Architectural Approach

Project Monitor uses a web-based application architecture with Supabase as its backend platform.

The system follows a feature-oriented frontend structure with a managed PostgreSQL database.

**Architecture type:**

- Web application
- Client-server architecture
- Backend-as-a-Service (BaaS)
- Relational database
- Feature-oriented frontend architecture

---

## 2. Technology Stack

| Layer                | Technology         | Responsibility                |
| -------------------- | ------------------ | ----------------------------- |
| Frontend Framework   | Next.js            | Application framework         |
| Routing              | Next.js App Router | Page routing                  |
| Programming Language | TypeScript         | Type safety                   |
| UI Library           | React              | Component rendering           |
| Styling              | Tailwind CSS       | UI styling                    |
| UI Components        | shadcn/ui          | Reusable interface components |
| Backend Platform     | Supabase           | Backend services              |
| Database             | PostgreSQL         | Persistent data storage       |
| Authentication       | Supabase Auth      | User authentication           |
| Authorization        | Supabase RLS       | Database access control       |
| Data Visualization   | Recharts           | Dashboard charts              |
| Icons                | Lucide React       | Interface icons               |
| Deployment           | Vercel             | Web application hosting       |
| Database Hosting     | Supabase           | Managed PostgreSQL hosting    |
| ORM                  | PRISMA ORM          |

The selected technologies should remain consistent unless a change is explicitly approved.

---

## 3. High-Level System Architecture

### 3.1 System Components

The system consists of the following major components:

**1. Presentation Layer**

Responsible for displaying the user interface and handling user interactions.

Components include:

- Dashboard
- Projects Management
- Monthly Monitoring Periods
- Document Tracking
- Monthly Tracking
- Personnel Management
- Reports

**2. Application Layer**

Responsible for application behavior and business logic.

Responsibilities include:

- Form validation
- Data transformation
- Business rule enforcement
- Dashboard calculations
- Document filtering
- Monthly snapshot processing
- Report generation

**3. Backend Services Layer**

Supabase provides backend capabilities, including:

- Authentication
- Database access
- PostgreSQL
- Row Level Security
- Database functions when necessary

**4. Data Layer**

PostgreSQL stores application records and monthly monitoring data.

### 3.2 High-Level Architecture Diagram

```mermaid
flowchart TB
    USER["User"]

    subgraph FRONTEND["Frontend Layer - Next.js"]
        UI["Application UI"]
        ROUTES["App Router"]
        FEATURES["Feature Modules"]
        COMPONENTS["Shared Components"]
        LOGIC["Application Logic"]
    end

    subgraph BACKEND["Backend Layer - Supabase"]
        AUTH["Supabase Auth"]
        API["Supabase Data API"]
        RLS["Row Level Security"]
        FUNCTIONS["Database Functions"]
    end

    subgraph DATABASE["Database Layer - PostgreSQL"]
        PROJECTS["Projects"]
        MONITORING["Project Monitoring"]
        DOCUMENTS["Documents"]
        PERSONNEL["Personnel"]
        DOCTYPES["Document Types"]
    end

    USER --> UI
    UI --> ROUTES
    ROUTES --> FEATURES
    FEATURES --> COMPONENTS
    FEATURES --> LOGIC

    LOGIC --> AUTH
    LOGIC --> API
    API --> RLS
    RLS --> PROJECTS
    RLS --> MONITORING
    RLS --> DOCUMENTS
    RLS --> PERSONNEL
    RLS --> DOCTYPES

    FUNCTIONS --> DATABASE
```

---

## 4. Frontend Architecture

### 4.1 Application Structure

The frontend uses Next.js App Router and a feature-oriented folder structure.

Recommended structure:

```text
src/
│
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── projects/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       ├── page.tsx
│   │   │       └── monitoring/
│   │   │           └── [monitoringId]/
│   │   │               └── page.tsx
│   │   │
│   │   ├── documents/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── monthly-tracking/
│   │   │   └── page.tsx
│   │   │
│   │   ├── personnel/
│   │   │   └── page.tsx
│   │   │
│   │   ├── reports/
│   │   │   └── page.tsx
│   │   │
│   │   └── settings/
│   │       └── page.tsx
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
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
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

### 4.2 Component Responsibilities

**App Router**

- Defines application routes.
- Organizes authenticated and public pages.
- Provides shared layouts.

**Feature Modules**

- Contain feature-specific components.
- Handle feature-specific data operations.
- Maintain feature-specific types and hooks.

**Shared Components**

- Provide reusable UI elements.
- Maintain consistent interface behavior.
- Reduce duplicated code.

**Utility Layer**

- Contains common helper functions.
- Handles date formatting.
- Handles number formatting.
- Provides shared validation utilities.

### 4.3 Server and Client Components

Use React Server Components by default where appropriate.

Use Client Components for interfaces requiring:

- Interactive forms.
- Dialogs and dropdowns.
- Search and filtering interactions.
- Charts requiring client-side interaction.
- Browser-side Supabase operations.

Avoid converting entire pages into Client Components when only a small section requires interactivity.

---

## 5. Backend Architecture

### 5.1 Supabase Responsibilities

Supabase provides the primary backend infrastructure.

| Service            | Responsibility                               |
| ------------------ | -------------------------------------------- |
| Supabase Auth      | Authentication and session management        |
| PostgreSQL         | Persistent data storage                      |
| Supabase Data API  | Database access                              |
| RLS                | Authorization and data access policies       |
| Database Functions | Atomic operations and complex database logic |

### 5.2 Data Access Strategy

Organize database access through feature-specific service functions.

Example:

```text
features/
└── projects/
    └── services/
        ├── getProjects.ts
        ├── getProjectById.ts
        ├── createProject.ts
        ├── updateProject.ts
        └── deleteProject.ts
```

Responsibilities:

- Retrieve project records.
- Create new projects.
- Update project information.
- Delete projects according to relationship constraints.
- Retrieve related project outputs.

Avoid writing complex database queries directly inside UI components.

### 5.3 Business Logic Placement

Business logic should be placed according to its complexity and security requirements.

| Logic                      | Recommended Location                  |
| -------------------------- | ------------------------------------- |
| Basic UI formatting        | Frontend                              |
| Form validation            | Frontend and server-side validation   |
| Simple data filtering      | Frontend or database query            |
| Dashboard aggregation      | Database query or server-side service |
| Snapshot creation          | Database transaction/function         |
| Access control             | PostgreSQL RLS                        |
| Complex report aggregation | Database query or server-side service |

Important business operations must not depend solely on client-side validation.

---

## 6. Database Architecture

### 6.1 Database Overview

Project Monitor uses PostgreSQL as its primary relational database.

The database is designed around six core entities:

1. Personnel
2. Project
3. ProjectMonitoring
4. Document
5. DocumentPIC
6. DocumentType

### 6.2 Entity Relationship Diagram

```mermaid
erDiagram
    PERSONNEL ||--o{ PROJECTS : "project_pic"
    PERSONNEL ||--o{ DOCUMENT_PIC : "assigned_to"

    PROJECTS ||--o{ PROJECT_MONITORING : contains
    PROJECT_MONITORING ||--o{ DOCUMENTS : contains
    
    DOCUMENT_TYPE ||--o{ DOCUMENTS : categorizes
    DOCUMENTS ||--o{ DOCUMENT_PIC : "has_pics"

    PERSONNEL {
        string id PK
        string name
        string position
        enum status
        timestamp created_at
        timestamp updated_at
    }

    PROJECTS {
        string id PK
        string name
        enum platform
        string project_pic_id FK
        enum status
        text description
        timestamp created_at
        timestamp updated_at
    }

    PROJECT_MONITORING {
        string id PK
        string project_id FK
        int month
        int year
        timestamp created_at
        timestamp updated_at
    }

    DOCUMENTS {
        string id PK
        string monitoring_id FK
        string document_type_id FK
        string name
        string word_document_url
        string pdf_document_url
        enum status
        timestamp created_at
        timestamp updated_at
    }

    DOCUMENT_PIC {
        string document_id PK_FK
        string personnel_id PK_FK
        timestamp assigned_at
    }

    DOCUMENT_TYPE {
        string id PK
        string name
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }
```

### 6.3 Entity Responsibilities

#### Projects

Stores the main project information.

Fields:

- id
- name
- platform (enum)
- projectPicId
- status (enum)
- description
- created_at
- updated_at

Each project belongs to one platform and has one primary PIC.

#### ProjectMonitoring

Stores monthly monitoring periods for each project.

Fields:

- id
- projectId
- month (1-12)
- year
- created_at
- updated_at

Each monitoring period belongs to one project. The combination of projectId + month + year must be unique.

#### Documents

Stores document tracking records.

Fields:

- id
- monitoringId
- documentTypeId
- name
- wordDocumentUrl
- pdfDocumentUrl
- status (enum)
- created_at
- updated_at

The document's project and platform are obtained through its parent monitoring period and project.

The document's PICs are obtained through the DocumentPIC many-to-many relationship.

#### Personnel

Stores personnel information.

Fields:

- id
- name
- position
- status (ACTIVE/INACTIVE enum)
- created_at
- updated_at

Inactive personnel remain available as historical references.

#### DocumentPIC

Stores the many-to-many relationship between documents and personnel.

Fields:

- documentId (PK, FK)
- personnelId (PK, FK)
- assignedAt

One document can have multiple PICs. One personnel member can be assigned to multiple documents.

#### DocumentType

Stores document type master data.

Fields:

- id
- name (unique)
- isActive
- created_at
- updated_at

Initial types: PRD, BRD, TSD, Testing, BA, Release/Deployment, Laporan, UAT Report, Other.

### 6.4 Database Constraints

Recommended constraints:

- All primary keys use CUID strings.
- Project PIC references an existing personnel record (onDelete: Restrict).
- Monitoring projectId references an existing project (onDelete: Restrict).
- Document monitoringId references an existing monitoring period (onDelete: Restrict).
- Document documentTypeId references an existing document type (onDelete: Restrict).
- DocumentPIC documentId references an existing document (onDelete: Cascade).
- DocumentPIC personnelId references an existing personnel (onDelete: Restrict).
- Document status must use an approved enum value.
- ProjectMonitoring (projectId + month + year) must be unique.
- DocumentType name must be unique.

Deletion behavior must be defined carefully to prevent accidental loss of monitoring data.

### 6.5 Database Indexes

Recommended indexes:

| Table              | Column               |
| ------------------ | -------------------- |
| Project            | platform             |
| Project            | status               |
| Project            | name                 |
| ProjectMonitoring  | month, year          |
| ProjectMonitoring  | projectId (unique combo with month, year) |
| Document           | monitoringId         |
| Document           | status               |
| Document           | documentTypeId       |
| DocumentPIC        | personnelId          |
| DocumentType       | name (unique)        |

Additional indexes may be introduced based on actual query performance.

---

## 7. Data Relationship and Inheritance

### 7.1 Project to Monitoring Period

A project can contain multiple monitoring periods.

```text
Project
  ├── August 2026
  ├── September 2026
  └── October 2026
```

Each monitoring period belongs to exactly one project and is identified by project + month + year (unique).

### 7.2 Monitoring Period to Document

A monitoring period can contain multiple documents.

```text
August 2026
  ├── BRD
  ├── PRD
  ├── TSD
  └── Testing Document
```

Each document belongs to exactly one monitoring period.

### 7.3 Platform Inheritance

The platform is stored at the project level.

```text
Project
  └── Platform: SATUSEHAT Platform
      └── August 2026
          └── Document A
```

The document platform is derived from the parent project through the monitoring period.

Do not store duplicate platform values in the documents table.

### 7.4 PIC Assignment

PICs are assigned at two levels:

1. **Project PIC**: One primary PIC per project stored in the project record.
2. **Document PICs**: Multiple PICs per document through the DocumentPIC many-to-many relationship.

```text
Project
  ├── Project PIC: Personnel A
  └── August 2026
      └── Document A
          ├── PIC: Personnel B
          ├── PIC: Personnel C
          └── PIC: Personnel D
```

Document PICs are independent of the project PIC.

---

## 8. Application Data Flow

### 8.1 General Data Flow

```mermaid
flowchart TD
    USER["User Interaction"]
    UI["Next.js UI"]
    VALIDATION["Input Validation"]
    SERVICE["Feature Service"]
    AUTH["Supabase Authentication"]
    RLS["Row Level Security"]
    DB["PostgreSQL"]
    RESPONSE["Response Handling"]
    UPDATE["UI Update"]

    USER --> UI
    UI --> VALIDATION
    VALIDATION --> SERVICE
    SERVICE --> AUTH
    AUTH --> RLS
    RLS --> DB
    DB --> RESPONSE
    RESPONSE --> UPDATE
```

### 8.2 Create Project Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Project Form
    participant Service as Project Service
    participant DB as Supabase

    User->>UI: Enter project information
    UI->>UI: Validate required fields
    UI->>Service: Submit project data
    Service->>DB: Insert project
    DB-->>Service: Return project record
    Service-->>UI: Return result
    UI-->>User: Display success notification
```

### 8.3 Create Document Flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Document Form
    participant Service as Document Service
    participant DB as Supabase

    User->>UI: Select project
    UI->>DB: Retrieve monitoring periods
    DB-->>UI: Return available periods

    User->>UI: Select monitoring period (month + year)
    UI->>DB: Retrieve active personnel for PIC selection
    DB-->>UI: Return active personnel

    UI->>UI: Display inherited platform from project

    User->>UI: Select document type
    User->>UI: Select one or more PICs
    User->>UI: Submit document information
    UI->>Service: Validate and submit
    Service->>DB: Insert document
    Service->>DB: Insert DocumentPIC records
    DB-->>Service: Return saved record
    Service-->>UI: Return result
    UI-->>User: Display success notification
```

### 8.4 Monthly Tracking Flow

```mermaid
flowchart TD
    A["Select Reporting Month and Year"]
    B["Query Monitoring Periods for Selected Month/Year"]
    C["Retrieve Associated Documents"]
    D["Calculate Aggregated Summary"]
    E["Display Monthly Summary"]
    F["Display Platform Distribution"]
    G["Display Document Type Distribution"]
    H["Display Completion Percentage"]

    A --> B
    B --> C
    C --> D
    D --> E
    D --> F
    D --> G
    D --> H
```

Monthly tracking is calculated dynamically from existing ProjectMonitoring and Document records.

No snapshot creation is required. Historical data is preserved through the monitoring period structure.

---

## 9. Monthly Monitoring Architecture

### 9.1 Monitoring Strategy

Project Monitor uses a project monitoring period structure for organizing documents by month and year.

Each ProjectMonitoring record represents a specific month and year within a project. Documents are associated with monitoring periods, not directly with projects.

### 9.2 Monitoring Period Processing

The recommended process is:

1. User creates or selects a project.
2. User creates a monitoring period (month + year) for that project.
3. System validates that the combination of projectId + month + year is unique.
4. User creates documents under the monitoring period.
5. User assigns multiple PICs to each document through DocumentPIC.
6. Monthly progress is calculated dynamically from document statuses.

### 9.3 Historical Data Preservation

Historical reports retrieve monitoring periods from the selected month and year.

For example:

To view September 2026 progress, the system queries all ProjectMonitoring records where month = 9 and year = 2026, then retrieves their associated documents and calculates aggregated metrics.

### 9.4 Data Modification

Monitoring periods and their documents can be edited at any time.

If a document marked CARRY_OVER needs to be tracked in a subsequent month, a new document record must be created in the new monitoring period. Documents are not automatically carried over.

---

## 10. Dashboard and Reporting Architecture

### 10.1 Dashboard Data Sources

The dashboard calculates metrics from current project monitoring periods and document records.

**Current Overview**

Derived from all monitoring periods and their documents.

**Historical Overview**

Derived from monitoring periods filtered by month and year.

All data is calculated dynamically from the database.

### 10.2 Dashboard Metrics

Required metrics:

- Total Deliverables
- Done
- In Progress
- Not Started
- Completion Rate

### 10.3 Completion Calculation

```ts
const completionRate =
  totalDeliverables > 0 ? (doneCount / totalDeliverables) * 100 : 0
```

CARRY_OVER status documents are included in total deliverables but not in the done count.

### 10.4 Reporting Queries

Use database queries or server-side services for aggregations where appropriate.

Avoid retrieving unnecessary document records when only summary counts are needed.

### 10.5 Export Architecture

The Excel export process should:

1. Receive selected filters (platform, project, month, year, document type, PIC, status).
2. Retrieve the relevant monitoring periods and documents.
3. Apply the same business rules as the report preview.
4. Include Word and PDF document URLs.
5. Format the data.
6. Generate the Excel file.
7. Return the file for download.

The export must produce consistent results with the displayed report.

---

## 11. Authentication and Authorization Architecture

### 11.1 Authentication

Supabase Auth manages user authentication.

The application should support:

- Login
- Session management
- Logout
- Protected application routes

### 11.2 Authorization

PostgreSQL Row Level Security protects database records.

For the initial personal-use MVP, access policies should be designed around the authenticated user.

If the application later supports multiple independent users, introduce an explicit ownership model and corresponding policies.

### 11.3 Security Rules

- Enable RLS on protected tables.
- Never expose the service role key to the browser.
- Validate sensitive operations on the server or database.
- Protect authenticated routes.
- Validate user input before database operations.
- Avoid exposing internal database errors to the interface.

---

## 12. Deployment Architecture

### 12.1 Deployment Components

| Component           | Platform            |
| ------------------- | ------------------- |
| Web Application     | Vercel              |
| Database            | Supabase PostgreSQL |
| Authentication      | Supabase Auth       |
| Database Migrations | Supabase CLI        |
| Source Control      | GitHub              |

### 12.2 Deployment Flow

```mermaid
flowchart TD
    DEV["Developer"]
    GIT["GitHub Repository"]
    BUILD["Vercel Build"]
    APP["Production Application"]
    SUPA["Supabase Project"]
    DB["PostgreSQL Database"]

    DEV --> GIT
    GIT --> BUILD
    BUILD --> APP
    APP --> SUPA
    SUPA --> DB
```

### 12.3 Environment Configuration

Maintain separate environment configurations for local development and production.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

Production credentials must be configured through the hosting platform's environment settings.

Do not commit secrets into GitHub.

### 12.4 Database Migration Deployment

Database schema changes must be managed through migration files.

Review and apply migrations to the appropriate environment before deploying application code that depends on the new schema.

---

## 13. Performance and Scalability

### 13.1 Database Performance

- Add indexes to frequently queried columns.
- Use pagination for large datasets.
- Avoid unnecessary full-table retrieval.
- Retrieve only the required columns.
- Use database-side aggregation where appropriate.

### 13.2 Frontend Performance

- Use Server Components where appropriate.
- Avoid unnecessary client-side rendering.
- Reuse shared components.
- Avoid excessive data fetching.
- Load chart data efficiently.
- Use skeleton loading states.

### 13.3 Scalability Considerations

The architecture should allow future expansion without requiring a complete rewrite.

Potential future enhancements include:

- Multiple users.
- Role-based access.
- Advanced analytics.
- Bulk Excel import.
- Document version history.
- More advanced reporting.

These are not required for the initial MVP.

---

## 14. Technical Constraints and Design Decisions

The following decisions define the initial architecture.

| Area                  | Decision                                    |
| --------------------- | ------------------------------------------- |
| Application Type      | Personal project monitoring web application |
| Frontend              | Next.js with TypeScript                     |
| Backend               | Supabase                                    |
| Database              | PostgreSQL                                  |
| ORM                   | Prisma ORM 7                                |
| Authentication        | Supabase Auth                               |
| Authorization         | Server-side validation                      |
| Project Platform      | One platform per project (enum)             |
| Project Ownership     | One primary project PIC                     |
| Monitoring Periods    | Month + year per project (unique)           |
| Document Ownership    | Many-to-many PICs through DocumentPIC       |
| Document Platform     | Inherited from parent project               |
| Document Organization | Organized by monitoring periods             |
| Historical Tracking   | Preserved through monitoring period records |
| Primary Export        | Excel with Word and PDF links               |
| Deployment            | Vercel and Supabase                         |

---

## 15. Architecture Implementation Priorities

The implementation should follow this sequence.

| Phase | Component                                | Priority |
| ----- | ---------------------------------------- | -------- |
| 1     | Project Initialization and Configuration | P1       |
| 2     | Supabase Setup and Database Schema       | P1       |
| 3     | Authentication and Route Protection      | P1       |
| 4     | Application Layout and Shared Components | P1       |
| 5     | Personnel Management                     | P1       |
| 6     | Document Type Management                 | P1       |
| 7     | Projects Management                      | P1       |
| 8     | Project Monitoring Periods Management    | P1       |
| 9     | Document Tracking with Multiple PICs     | P1       |
| 10    | Dashboard Overview                       | P2       |
| 11    | Monthly Tracking                         | P2       |
| 12    | Reports and Excel Export                 | P2       |
| 13    | Monthly Comparison and Enhancements      | P3       |

---

## 16. Architecture Acceptance Criteria

The architecture is considered ready for implementation when:

- [ ] Frontend architecture is defined.
- [ ] Backend responsibilities are documented.
- [ ] Database entities and relationships are defined.
- [ ] Project, monitoring period, and document relationships are documented.
- [ ] Monthly monitoring architecture is defined.
- [ ] Dashboard and reporting data sources are defined.
- [ ] Authentication and authorization strategy is documented.
- [ ] Database migration strategy is established.
- [ ] Environment configuration is defined.
- [ ] Deployment architecture is documented.
- [ ] Performance and scalability considerations are addressed.

---

## 17. Final Architecture Principle

Project Monitor should follow a simple, reliable, and maintainable architecture.

The implementation should prioritize:

1. Data integrity over unnecessary complexity.
2. Clear separation of responsibilities.
3. Consistent business logic.
4. Secure database access.
5. Reliable historical reporting.
6. Reusable frontend components.

The architecture should support the application's current requirements while allowing future improvements without introducing unnecessary technical overhead.

**End of Architecture Document**
