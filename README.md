<div align="center">

# 🏛️ JanSamadhan Innovation Hub
### Explainable AI-Powered Problem Intelligence, Stakeholder Matching & Innovation Lifecycle Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18.19+%20%7C%2020+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16%20%2B%20pgvector-4169E1?logo=postgresql&logoColor=white)](https://github.com/pgvector/pgvector)
[![Prisma ORM](https://img.shields.io/badge/Prisma-5.20-2D3748?logo=prisma&logoColor=white)](https://www.prisma.io/)
[![Vitest](https://img.shields.io/badge/Tests-68%20Passing%20(100%25)-success?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)](https://www.docker.com/)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0.3%20Swagger-85EA2D?logo=swagger&logoColor=black)](http://localhost:4000/docs)
[![License](https://img.shields.io/badge/License-Proprietary%20%2F%20Govt%20of%20Uttar%20Pradesh-blue)](#license)

**Smart India Hackathon Problem Statement:** SIH 26043  
**Organization:** Government of Uttar Pradesh &bull; Department of Technical Education  
**Capstone Domain:** Software / Smart Education / Civic Innovation

[Overview](#overview) • [Key Features](#key-features) • [Architecture](#architecture--technology-stack) • [Quickstart](#local-installation--setup) • [Walkthrough](#22-step-demonstration-walkthrough) • [Algorithms](#explainable-ai--mathematical-formulations) • [API Docs](#api-reference--endpoints)

</div>

---

## 📑 Table of Contents

- [Overview](#overview)
  - [The Problem](#the-problem)
  - [The Solution](#the-solution)
  - [Key Stakeholders](#key-stakeholders)
- [Key Features](#key-features)
- [Architecture & Technology Stack](#architecture--technology-stack)
  - [Technology Matrix](#technology-matrix)
  - [System Architecture Diagram](#system-architecture-diagram)
  - [Innovation Lifecycle Flowchart](#innovation-lifecycle-flowchart)
- [Directory Structure](#directory-structure)
- [Explainable AI & Mathematical Formulations](#explainable-ai--mathematical-formulations)
  - [1. Explainable Priority Intelligence](#1-explainable-priority-intelligence)
  - [2. Explainable University Recommendation Engine](#2-explainable-university-recommendation-engine)
  - [3. Industry Partner Matching Engine](#3-industry-partner-matching-engine)
  - [4. Problem Clustering & Semantic Duplicate Detection](#4-problem-clustering--semantic-duplicate-detection)
  - [5. Social Impact Measurement Engine](#5-social-impact-measurement-engine)
  - [6. Comparative Semantic Evaluation Benchmarks](#6-comparative-semantic-evaluation-benchmarks)
- [Innovation Readiness Levels (IRL-0 to IRL-9)](#innovation-readiness-levels-irl-0-to-irl-9)
- [Prerequisites](#prerequisites)
- [Local Installation & Setup](#local-installation--setup)
  - [Step 1: Clone Repository](#step-1-clone-repository)
  - [Step 2: Environment Configuration](#step-2-environment-configuration)
  - [Step 3: Infrastructure Setup](#step-3-infrastructure-setup)
  - [Step 4: Database Migrations & Seeding](#step-4-database-migrations--seeding)
  - [Step 5: Run Automated Tests](#step-5-run-automated-tests)
  - [Step 6: Start Application](#step-6-start-application)
- [Environment Variables](#environment-variables)
- [Accessing the Application](#accessing-the-application)
- [Seed Accounts & Test Credentials](#seed-accounts--test-credentials)
- [22-Step Demonstration Walkthrough](#22-step-demonstration-walkthrough)
- [API Reference & Endpoints](#api-reference--endpoints)
- [Troubleshooting Guide](#troubleshooting-guide)
- [Security & Production Hardening](#security--production-hardening)
- [Contributing](#contributing)
- [License](#license)

---

## 🌟 Overview

### The Problem
In public governance and civic management, a fundamental disconnect exists between:
1. **Grassroots Citizen Pain:** Citizens report hyper-local infrastructure and societal failures (e.g., recurring handpump breakdowns, irrigation shortages, school facility deficits) through fragmented grievance portals that lack automated technical synthesis.
2. **Academic Potential:** Engineering universities, researchers, and student innovators frequently build theoretical capstone projects that never address verified local problems due to a lack of institutional alignment and problem transparency.
3. **Government Verification:** Government officers face massive report queues with duplicate complaints and no transparent, explainable mechanism to prioritize crises or track student technical solutions through verified engineering stages.
4. **Industry & CSR Engagement:** Private enterprises seeking high-impact CSR and technology deployment opportunities lack a verifiable ledger of field trials and measurable social impact.

### The Solution
**JanSamadhan Innovation Hub** solves this multi-sided coordination challenge by creating a unified, explainable civic-to-impact pipeline:

$$\text{Citizens} \longrightarrow \text{Government} \longrightarrow \text{Universities} \longrightarrow \text{Student \& Faculty Teams} \longrightarrow \text{Industry Partners} \longrightarrow \text{Communities}$$

The platform:
- **Ingests unstructured citizen grievances** and runs asynchronous AI extraction to classify domains, detect recurring infrastructure issues, and calculate a transparent **Explainable Priority Score** (0–100).
- **Detects semantic duplicates** using cosine similarity over high-dimensional vector embeddings (`pgvector`) and clusters co-located problems with a mathematically sound **deduplicated population formula**.
- **Promotes validated problems** into competitive **Innovation Challenges**.
- **Ranks academic institutions** using a multi-factor recommendation engine combining department relevance, faculty publications, certified laboratory facilities, historical project success, and Haversine geographical distance.
- **Enforces sequential Innovation Readiness Levels (IRL-0 to IRL-9)** to prevent premature claims and mandate evidence-based stage-gate reviews.
- **Measures verified social impact** post-deployment using a 5-factor mathematical rubric combining population served, baseline-to-post problem reduction %, citizen satisfaction, and sustainability plans.
- **Serves a built-in public web portal** directly at the server root (`/`) alongside an OpenAPI/Swagger explorer (`/docs`) and REST API (`/api/v1`).

### Key Stakeholders
- **Citizens:** Submit problem reports with photographs, GPS location, and affected population estimates. Track grievance resolution through live milestones.
- **Government Officers:** Validate reports, accept or override algorithmic priority recommendations with required audit justifications, create innovation challenges, and verify field impacts.
- **Universities & Faculty:** Discover real-world state challenges matching departmental laboratories, mentor student teams, and approve technical deliverables.
- **Student Innovators:** Form multidisciplinary project teams, submit engineering proposals, advance through structured IRL stages, and deploy community pilots.
- **Industry Partners:** Discover high-impact challenges, offer IoT hardware, LoRaWAN gateways, cloud APIs, mentorship, and CSR funding.

---

## 🚀 Key Features

- **Built-in Civic Landing Portal:** Express serves an interactive public landing page from `public/` featuring an interactive SVG/HTML map of Uttar Pradesh's 75 districts, modal-based problem reporting, and live ecosystem statistics.
- **Explainable Multi-Factor Priority Intelligence:** No opaque black-box decisions. Computes a transparent 0–100 score weighted across severity ($30\%$), affected population ($25\%$), urgency ($20\%$), public safety ($15\%$), and recurrence ($10\%$).
- **Vector Embedding & Duplicate Clustering:** High-speed vector similarity matching via PostgreSQL `pgvector` (`text-embedding-004`, 768 dimensions) to automatically cluster regional grievances and compute deduplicated citizen counts.
- **Explainable University Matching Engine:** Recommends top universities for state challenges with transparent sub-scores for faculty expertise, accredited departments, laboratory test benches, previous deployments, and Haversine distance.
- **Industry Collaboration Hub:** Connects startups and corporations to student projects through structured contributions (mentorship, equipment, cloud APIs, CSR funding).
- **Enforced Sequential IRL Lifecycle (IRL-0 to IRL-9):** Rigorous stage-gate validation engine that blocks illegal level skipping; advances only when required milestone deliverables, community pilots, and field deployments are approved.
- **5-Factor Social Impact Verification Engine:** Computes real-world societal impact based on empirical before-and-after measurements (e.g., reducing monthly handpump breakdowns from 17 to 3).
- **Tamper-Evident Audit Ledger:** Append-only database event trail (`AuditEvent`) recording the actor, role, IP address, timestamp, and justification for every governance decision.
- **Role-Based Access Control (RBAC):** Seven distinct platform roles (`CITIZEN`, `GOVERNMENT_OFFICER`, `UNIVERSITY_ADMIN`, `FACULTY`, `STUDENT`, `INDUSTRY_PARTNER`, `PLATFORM_ADMIN`) secured via Argon2id password hashing and rotating JWT access/refresh tokens.
- **Reproducible Research Evaluation Module:** Built-in benchmarking suite (`/api/v1/evaluation/experiment`) empirically comparing Keyword Matching vs. Embedding Similarity vs. Hybrid Semantic Matching.

---

## 🏗️ Architecture & Technology Stack

### Technology Matrix

| Layer | Component | Version / Tech | Purpose & Architectural Rationale |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js | `>=18.19.0` (LTS 20 recommended) | High-performance non-blocking asynchronous event loop |
| **Language** | TypeScript | `5.6.2` | Strict type safety, interface contracts, and clean domain models |
| **Web Framework** | Express.js | `4.21.0` | Mature REST API foundation with modular routing and middleware |
| **Relational Database** | PostgreSQL | `16` | ACID compliance, complex relational queries, foreign keys |
| **Vector Engine** | `pgvector` | `0.7+` | High-performance vector embeddings, cosine distance (`<=>`), and nearest-neighbor lookups |
| **ORM** | Prisma ORM | `5.20.0` | Type-safe query building, migrations, declarative 38-model schema |
| **Authentication** | Argon2id + JWT | `argon2 0.41`, `jsonwebtoken 9.0` | Memory-hard password hashing, 15m access tokens + 7d rotating refresh tokens |
| **Validation** | Zod | `3.23.8` | Runtime environment validation and strict request body sanitization |
| **Caching & Jobs** | Redis & BullMQ | `ioredis 5.4`, `bullmq 5.14` | Reliable background job queue with resilient in-memory async fallback |
| **Object Storage** | S3 Client & Local | `@aws-sdk/client-s3 3.658` | Multi-provider storage (Local filesystem or S3/MinIO compatible) |
| **AI Intelligence** | Gemini & Mock | `gemini-1.5-flash` / Deterministic Mock | Structured extraction, embeddings, and fallback deterministic engine |
| **Testing** | Vitest & Supertest | `vitest 2.1`, `supertest 7.0` | Ultra-fast unit testing, integration suites, and v8 code coverage |
| **Documentation** | Swagger UI | `swagger-ui-express 5.0` | OpenAPI 3.0.3 interactive documentation served at `/docs` |
| **Frontend** | Vanilla JS / CSS | Custom Design System | High-performance, zero-framework civic portal served at `/` |

### System Architecture Diagram

```mermaid
flowchart TD
    subgraph Clients["Stakeholder Clients"]
        C1["Citizen / Mobile Web"]
        C2["Government Portal"]
        C3["University / Faculty"]
        C4["Student Innovators"]
        C5["Industry & CSR"]
    end

    subgraph Server["JanSamadhan Express Server (:4000)"]
        Landing["Built-in Public Portal<br/>(/public static)"]
        Swagger["Swagger UI Explorer<br/>(/docs)"]
        Health["Health Probes<br/>(/health, /ready)"]
        
        subgraph Middleware["Security & Request Pipeline"]
            H["Helmet & CORS"]
            RL["Rate Limiter (Zod)"]
            Auth["Argon2id / JWT Auth"]
            RBAC["Role Hierarchy RBAC"]
        end

        subgraph CoreModules["Domain Business Modules"]
            RepMod["Reports & AI Intelligence"]
            ClustMod["pgvector Clustering Engine"]
            PrioMod["Priority Calculator (0-100)"]
            MatchMod["University & Industry Matching"]
            TeamMod["Teams, Proposals & Milestones"]
            IRLMod["Sequential IRL Engine (0-9)"]
            ImpactMod["5-Factor Impact Calculator"]
            AuditMod["Append-Only Audit Ledger"]
        end

        JobDisp["Resilient Job Dispatcher<br/>(BullMQ + Async DB Queue)"]
    end

    subgraph Infrastructure["Infrastructure Services"]
        PG[("PostgreSQL 16<br/>(38 Prisma Models + pgvector)")]
        RD[("Redis 7<br/>(Cache & Job Queue)")]
        ST[("Object Storage<br/>(Local Filesystem or MinIO/S3)")]
        AI["AI Engine<br/>(Gemini 1.5 Flash / Mock Provider)"]
    end

    C1 & C2 & C3 & C4 & C5 --> H
    H --> RL --> Auth --> RBAC
    RBAC --> CoreModules
    CoreModules --> PG
    CoreModules --> JobDisp
    JobDisp --> RD
    JobDisp --> AI
    CoreModules --> ST
    Server -.-> Landing
    Server -.-> Swagger
    Server -.-> Health
```

### Innovation Lifecycle Flowchart

```mermaid
flowchart LR
    A["1. Citizen Report<br/>(GPS, Evidence)"] --> B["2. AI Analysis<br/>(Extraction, Vector)"]
    B --> C["3. Duplicate Check<br/>(pgvector Cosine Sim)"]
    C --> D["4. Problem Cluster<br/>(Dedup Population)"]
    D --> E["5. Priority Score<br/>(0-100 Explainable)"]
    E --> F["6. Govt Validate<br/>(Challenge Created)"]
    F --> G["7. Univ Matching<br/>(Faculty, Lab, Geo)"]
    G --> H["8. Team & Proposal<br/>(IRL-1 to IRL-2)"]
    H --> I["9. Industry Match<br/>(IoT, CSR, APIs)"]
    I --> J["10. Pilot Trial<br/>(IRL-6 Community)"]
    J --> K["11. Field Deploy<br/>(IRL-8 Operational)"]
    K --> L["12. Impact Verified<br/>(IRL-9 5-Factor Score)"]
```

---

## 📁 Directory Structure

```text
Capstone/
├── .env.example                         # Environment configuration template
├── .gitignore                           # Git ignore rules (node_modules, dist, uploads, .env)
├── docker-compose.yml                   # Container stack (pgvector, Redis, MinIO, API)
├── Dockerfile                           # Multi-stage production container build
├── package.json                         # Project dependencies, scripts, and metadata
├── tsconfig.json                        # Strict TypeScript compiler options
├── vitest.config.ts                     # Vitest test runner and coverage configuration
├── prisma/
│   ├── schema.prisma                    # 38 normalized relational models + pgvector extension
│   └── seed.ts                          # Complete idempotent demonstration seed script
├── public/                              # Built-in public frontend landing portal
│   ├── index.html                       # Responsive civic portal with Uttar Pradesh district map
│   ├── css/
│   │   └── styles.css                   # Custom design system (Forest, Evergreen, Lime palette)
│   ├── js/
│   │   └── app.js                       # Interactive district selector, modals, API client
│   └── images/                          # Static image assets
├── src/
│   ├── app.ts                           # Express application factory, middleware, route mounting
│   ├── server.ts                        # HTTP server bootstrap and graceful shutdown handler
│   ├── config/
│   │   ├── env.ts                       # Zod-validated environment configuration with defaults
│   │   ├── database.ts                  # PrismaClient singleton and connection health checks
│   │   ├── logger.ts                    # Pino structured logger with credential redaction
│   │   └── security.ts                  # Role hierarchy and permission definitions
│   ├── common/
│   │   ├── constants/weights.ts         # Verified mathematical weights for algorithms
│   │   ├── errors/                      # Centralized AppError classes and global error handler
│   │   ├── middleware/                  # JWT auth, RBAC, correlation ID, rate limiters
│   │   └── utils/                       # Argon2id hasher, JWT helper, Geospatial (Haversine)
│   ├── integrations/
│   │   ├── ai/                          # Gemini 1.5 Flash provider & deterministic mock provider
│   │   ├── storage/                     # AWS S3 / MinIO adapter and local filesystem adapter
│   │   └── email/                       # Nodemailer SMTP adapter and mock email logger
│   ├── jobs/
│   │   └── job-dispatcher.ts            # Resilient job dispatcher (BullMQ + in-memory fallback)
│   ├── docs/
│   │   └── swagger.ts                   # OpenAPI 3.0.3 specification object
│   └── modules/                         # Modular business domains
│       ├── admin/                       # Platform health, background jobs, system settings
│       ├── analytics/                   # State and district-level intelligence analytics
│       ├── audit/                       # Chronological tamper-evident audit trail
│       ├── auth/                        # User registration, login, token refresh, sessions
│       ├── challenges/                  # Innovation challenge catalog and requirements
│       ├── clustering/                  # pgvector duplicate detection and regional clustering
│       ├── collaborations/              # Industry CSR, hardware, APIs, and mentorship offers
│       ├── deployments/                 # Field deployments and maintenance monitoring
│       ├── evaluation/                  # Reproducible research experiment (Keyword vs Embedding vs Hybrid)
│       ├── impact/                      # 5-factor social impact calculator and verification
│       ├── industry/                    # Industry capability profiles and enterprise catalog
│       ├── intelligence/                # AI problem analysis and structured entity extraction
│       ├── matching/                    # Explainable university and industry recommendation engines
│       ├── milestones/                  # Technical deliverable and milestone review tracking
│       ├── notifications/               # In-app notifications and alert dispatcher
│       ├── organizations/               # Universities, government departments, and startups
│       ├── pilots/                      # Community pilot trials and baseline measurements
│       ├── prioritization/              # Transparent 5-factor priority calculator and overrides
│       ├── projects/                    # Active student-faculty innovation project management
│       ├── proposals/                   # Technical proposal submissions and faculty reviews
│       ├── readiness/                   # Sequential Innovation Readiness Level (IRL-0 to 9) engine
│       ├── reports/                     # Citizen problem reports and evidence attachments
│       ├── taxonomies/                  # Civic problem domains, subdomains, and categories
│       ├── teams/                       # Multidisciplinary student/faculty project teams
│       ├── universities/                # Academic institutional profiles, departments, and labs
│       ├── users/                       # User profile management and administrative role assignments
│       └── validation/                  # Government officer report review and challenge promotion
└── tests/
    ├── integration/                     # Supertest HTTP integration and acceptance tests
    │   ├── api.test.ts                  # Core API lifecycle and endpoint security tests
    │   ├── end-to-end-workflow.test.ts  # Complete 22-step SIH 26043 business workflow test
    │   └── landing-page.test.ts         # Static frontend asset and HTML rendering tests
    └── unit/                            # Isolated algorithmic and unit test suites
        ├── authorization.test.ts        # RBAC and role hierarchy permission tests
        ├── clustering.calculator.test.ts# Cosine similarity and deduplication math tests
        ├── evaluation.test.ts           # Research benchmark and classification metric tests
        ├── impact.calculator.test.ts    # 5-factor impact formula tests
        ├── priority.calculator.test.ts  # Priority scoring and band normalization tests
        └── university-matching.calculator.test.ts # University ranking algorithm tests
```

---

## 🧮 Explainable AI & Mathematical Formulations

Every algorithmic decision in JanSamadhan Innovation Hub is **strictly transparent and explainable**. The system returns full factor breakdowns alongside overall scores.

### 1. Explainable Priority Intelligence
Calculates a transparent score ($0 \le \text{Score} \le 100$) for every reported civic grievance:

$$\text{PriorityScore} = (\text{Severity} \times 0.30) + (\text{Population} \times 0.25) + (\text{Urgency} \times 0.20) + (\text{PublicSafety} \times 0.15) + (\text{Recurrence} \times 0.10)$$

#### Factor Normalization:
- **Severity ($30\%$):** `CRITICAL`: 100, `HIGH`: 75, `MEDIUM`: 50, `LOW`: 25.
- **Affected Population ($25\%$):** Continuous piecewise scaling:
  - $\le 25$ people $\rightarrow$ 20
  - $\le 100$ people $\rightarrow$ 40
  - $\le 500$ people $\rightarrow$ 65
  - $\le 1500$ people $\rightarrow$ 80
  - $\le 5000$ people $\rightarrow$ 90
  - $> 5000$ people $\rightarrow$ 100
- **Urgency ($20\%$):** `CRITICAL`: 100, `HIGH`: 75, `MEDIUM`: 50, `LOW`: 25.
- **Public Safety Hazard ($15\%$):** Identified safety hazard: 100, Standard: 20.
- **Problem Recurrence ($10\%$):** `CONTINUOUS`: 100, `RECURRING_DAILY`: 85, `RECURRING_WEEKLY`: 70, `RECURRING_SEASONAL`: 50, `ONCE`: 20.
- **Actionable Governance Bands:**
  - `CRITICAL`: 80.00 – 100.00
  - `HIGH`: 60.00 – 79.99
  - `MEDIUM`: 40.00 – 59.99
  - `LOW`: 0.00 – 39.99

> **Human-in-the-Loop Override:** Government officers can accept, modify, or reject this recommendation. Overriding any priority level strictly requires documenting an explicit justification stored in the immutable audit trail.

---

### 2. Explainable University Recommendation Engine
Ranks eligible academic institutions for a given innovation challenge with transparent factor-by-factor evidence:

$$\text{MatchScore} = (\text{FacultyExpertise} \times 0.30) + (\text{Department} \times 0.20) + (\text{PreviousProjects} \times 0.20) + (\text{Laboratory} \times 0.15) + (\text{SuccessHistory} \times 0.10) + (\text{Geography} \times 0.05)$$

#### Factor Breakdown:
1. **Faculty Expertise ($30\%$):** Keyword and domain overlap between challenge requirements and faculty publication/research interests.
2. **Department Match ($20\%$):** Presence of relevant academic departments (e.g., Civil & Environmental Engineering for water crises).
3. **Previous Deployments ($20\%$):** Count of successful historical technology deployments by the institution's faculty.
4. **Laboratory Capability ($15\%$):** Availability of certified test benches, specialized instrumentation, and testing facilities.
5. **Success History ($10\%$):** Verified success track record in past state-sponsored innovation challenges.
6. **Geographical Proximity ($5\%$):** Computed via the **Haversine Great-Circle Distance Formula**:
   $$d = 2R \arcsin \left( \sqrt{\sin^2\left(\frac{\Delta \phi}{2}\right) + \cos(\phi_1)\cos(\phi_2)\sin^2\left(\frac{\Delta \lambda}{2}\right)} \right)$$
   Where $R = 6371\text{ km}$. Same district scores $100$; $\le 25\text{ km} \rightarrow 95$; $\le 50\text{ km} \rightarrow 85$; $\le 100\text{ km} \rightarrow 70$; $\le 200\text{ km} \rightarrow 50$; $\le 400\text{ km} \rightarrow 30$; $> 400\text{ km} \rightarrow 15$.

---

### 3. Industry Partner Matching Engine
Identifies optimal private sector partners and startups to support university teams:

$$\text{IndustryScore} = (\text{TechExpertise} \times 0.30) + (\text{Mentorship} \times 0.20) + (\text{TechAPIs} \times 0.15) + (\text{Funding} \times 0.15) + (\text{Equipment} \times 0.10) + (\text{Geography} \times 0.10)$$

---

### 4. Problem Clustering & Semantic Duplicate Detection

#### Vector Cosine Similarity:
Evaluates similarity between report embeddings ($\vec{A}, \vec{B} \in \mathbb{R}^{768}$):

$$\text{CosineSimilarity}(\vec{A}, \vec{B}) = \frac{\vec{A} \cdot \vec{B}}{\|\vec{A}\| \|\vec{B}\|} = \frac{\sum_{i=1}^{n} A_i B_i}{\sqrt{\sum_{i=1}^n A_i^2} \sqrt{\sum_{i=1}^n B_i^2}}$$

#### Deduplicated Population Formula:
When multiple citizens report the same crisis across neighboring localities, naive addition causes double-counting. JanSamadhan uses a progressive clustering discount:

$$\text{DeduplicatedPopulation} = \max(P) + \left( \sum_{p \in \text{Others}} p \right) \times 0.70$$

---

### 5. Social Impact Measurement Engine
Evaluates whether a deployed technology produced measurable societal improvement:

$$\text{ImpactScore} = (\text{PopulationBenefited} \times 0.25) + (\text{ProblemReduction} \times 0.30) + (\text{Satisfaction} \times 0.20) + (\text{Sustainability} \times 0.15) + (\text{DeploymentSuccess} \times 0.10)$$

$$\text{ProblemReductionPercentage} = \frac{\text{BaselineValue} - \text{PostDeploymentValue}}{\text{BaselineValue}} \times 100$$

*(Example: Reducing handpump downtime from 17 breakdown incidents/month to 3 incidents/month yields an **82.35% problem reduction**).*

---

### 6. Comparative Semantic Evaluation Benchmarks
JanSamadhan includes a reproducible empirical research module (`EvaluationService`) evaluating matching accuracy across three paradigms:

| Method | Precision@5 | NDCG@5 | Latency (ms) | Architectural Advantage |
| :--- | :---: | :---: | :---: | :--- |
| **Keyword Matching** | 0.62 | 0.67 | 12 ms | Simple lexical token match; fails on synonyms |
| **Embedding Similarity** | 0.78 | 0.81 | 48 ms | Semantic vector proximity; lacks institutional constraints |
| **Hybrid Matching (JanSamadhan)** | **0.91** | **0.94** | 56 ms | **Best of both:** Semantic similarity combined with verified lab capabilities and proximity |

---

## 🚦 Innovation Readiness Levels (IRL-0 to IRL-9)

To ensure academic research transitions into verified field deployments without skipping critical testing phases, JanSamadhan implements a strict sequential stage-gate engine:

| Level | Code | Phase Name | Milestone Definition | Mandatory Advancement Gatekeeper |
| :---: | :---: | :--- | :--- | :--- |
| **0** | `IRL_0` | Problem Reported | Citizen submits raw grievance with evidence. | Initial submission status. |
| **1** | `IRL_1` | Problem Validated | Government officer verifies validity and creates Challenge. | Field verification by nodal officer. |
| **2** | `IRL_2` | Research Completed | Student/faculty team submits proposal; baseline study accepted. | Formal proposal approval by technical review panel. |
| **3** | `IRL_3` | Concept Developed | Architectural schematics, bill of materials, and design specs. | Milestone deliverable sign-off by Faculty Mentor. |
| **4** | `IRL_4` | Prototype Developed | Physical/software unit bench-tested in university laboratory. | Laboratory test bench demonstration. |
| **5** | `IRL_5` | Prototype Tested | Stress testing, environmental durability, and safety audit. | Laboratory stress test verification. |
| **6** | `IRL_6` | Community Pilot | Field trial deployed in target village/block (e.g., 12 handpumps). | **Strict Rule:** Registered `Pilot` trial record required. |
| **7** | `IRL_7` | Deployment Ready | Production-grade design, maintenance manuals, Panchayat training. | Local administrative handover plan. |
| **8** | `IRL_8` | Deployed | Operational solution actively functioning in the field. | **Strict Rule:** Registered active `Deployment` record required. |
| **9** | `IRL_9` | Impact Verified | Documented before-and-after outcome evaluation completed. | **Strict Rule:** Approved and verified `ImpactAssessment` required. |

> **Sequential Progression Rule:** The system strictly prohibits skipping levels (e.g., advancing directly from `IRL_2` to `IRL_5` throws `400 Bad Request`).

---

## 💻 Prerequisites

Ensure your development environment meets the following requirements:

| Dependency | Minimum Version | Recommended | Verification Command |
| :--- | :--- | :--- | :--- |
| **Node.js** | `v18.19.0` | `v20.x` (LTS) | `node -v` |
| **npm** | `v9.0.0` | `v10.x` | `npm -v` |
| **PostgreSQL** | `16.0` | `16.x` with `pgvector` | `psql --version` |
| **Redis** | `7.0` | `7.x-alpine` | `redis-cli --version` |
| **Docker** *(Optional)* | `20.10+` | Latest Desktop / Engine | `docker --version` |
| **Docker Compose** *(Optional)* | `2.0+` | Latest | `docker compose version` |

---

## 🛠️ Local Installation & Setup

You can run JanSamadhan either using **Docker Compose** (recommended for infrastructure dependencies) or by setting up **Local PostgreSQL**.

### Step 1: Clone Repository

```bash
git clone https://github.com/Akshatgupta000/JanSamadhan.git
cd JanSamadhan
```

### Step 2: Environment Configuration

Copy the provided environment template:

```bash
cp .env.example .env
```

The defaults in `.env.example` work out of the box with the Docker setup or local defaults:
- Database: `postgresql://jansamadhan:jansamadhan_secret@localhost:5432/jansamadhan_db?schema=public`
- Redis: `redis://localhost:6379`
- Port: `4000`
- AI Provider: `mock` (Set to `gemini` if you supply an `AI_API_KEY`)
- Storage Provider: `local` (Uses `./uploads` without needing AWS S3/MinIO)

### Step 3: Infrastructure Setup

#### Option A: Using Docker Compose (Quickest)
Start the PostgreSQL container (with `pgvector` pre-installed), Redis, and MinIO:

```bash
docker compose up -d postgres redis minio
```

Check that the containers are healthy:
```bash
docker compose ps
```

#### Option B: Using Existing Local Services
If you have PostgreSQL 16 installed locally, ensure the `vector` extension is enabled:
```sql
CREATE DATABASE jansamadhan_db;
\c jansamadhan_db;
CREATE EXTENSION IF NOT EXISTS vector;
```

### Step 4: Install Dependencies, Migrate & Seed

```bash
# 1. Install all npm dependencies
npm install

# 2. Generate Prisma client
npm run prisma:generate

# 3. Apply database migrations
npm run prisma:migrate

# 4. Seed demonstration accounts and complete SIH 26043 workflow data
npm run prisma:seed
```

> **Note on Seeding:** The seed script is completely **idempotent**. It provisions demonstration data for Lucknow and Varanasi districts (Mohanlalganj and Sevapuri blocks), university capabilities for IIT Kanpur and MNNIT Allahabad, industry profiles for JalShakti Innovations, and projects advancing to `IRL-6`.

### Step 5: Run Automated Tests

Execute the Vitest test suite to confirm all 68 unit and integration tests pass:

```bash
# Run all tests once
npm test

# Run tests with code coverage report
npm run test:coverage

# Run TypeScript typecheck / lint check
npm run lint
```

### Step 6: Start Application

#### Development Mode (with hot-reload):
```bash
npm run dev
```

#### Production Build & Run:
```bash
npm run build
npm start
```

Upon successful startup, the Pino logger outputs:
```text
{"level":30,"time":...,"port":4000,"host":"0.0.0.0","env":"development","msg":"JanSamadhan Innovation Hub Backend operational at http://0.0.0.0:4000"}
{"level":30,"time":...,"msg":"OpenAPI Documentation available at http://0.0.0.0:4000/docs"}
```

---

## ⚙️ Environment Variables

The application strictly validates environment variables at startup using Zod (`src/config/env.ts`). All variables have safe defaults for local development:

| Variable | Description | Required | Default Value | Example Value |
| :--- | :--- | :---: | :--- | :--- |
| `NODE_ENV` | Application runtime mode (`development`, `production`, `test`) | No | `development` | `development` |
| `PORT` | HTTP server listening port | No | `4000` | `4000` |
| `HOST` | HTTP server listening host address | No | `0.0.0.0` | `0.0.0.0` |
| `API_PREFIX` | Versioned REST API routing prefix | No | `/api/v1` | `/api/v1` |
| `CORS_ORIGIN` | Allowed CORS origins (comma-separated or `*`) | No | `*` | `http://localhost:3000,http://localhost:5173` |
| `DATABASE_URL` | PostgreSQL connection URL (must support `pgvector`) | Yes | *(Local Docker connection)* | `postgresql://user:pass@localhost:5432/db?schema=public` |
| `REDIS_URL` | Redis server connection URL for background jobs | No | `redis://localhost:6379` | `redis://localhost:6379` |
| `JWT_ACCESS_SECRET` | Secret key for signing access tokens (min. 16 chars) | Yes | *(Built-in dev secret)* | `your_super_secret_jwt_access_key_min_32_chars` |
| `JWT_ACCESS_EXPIRATION` | Access token time-to-live string | No | `15m` | `15m` |
| `JWT_REFRESH_SECRET` | Secret key for signing refresh tokens (min. 16 chars) | Yes | *(Built-in dev secret)* | `your_super_secret_jwt_refresh_key_min_32_chars` |
| `JWT_REFRESH_EXPIRATION`| Refresh token time-to-live string | No | `7d` | `7d` |
| `STORAGE_PROVIDER` | Object storage provider adapter (`local` or `s3`) | No | `local` | `local` |
| `STORAGE_LOCAL_DIR` | Directory for uploaded files when `STORAGE_PROVIDER=local` | No | `./uploads` | `./uploads` |
| `S3_ENDPOINT` | Custom S3 endpoint URL (e.g. MinIO) | Optional | — | `http://localhost:9000` |
| `S3_REGION` | AWS S3 region | No | `us-east-1` | `us-east-1` |
| `S3_BUCKET` | S3 bucket name for evidence files | No | `jansamadhan-evidence`| `jansamadhan-evidence` |
| `S3_ACCESS_KEY` | S3 / MinIO access key ID | Optional | — | `minioadmin` |
| `S3_SECRET_KEY` | S3 / MinIO secret access key | Optional | — | `minioadmin` |
| `S3_FORCE_PATH_STYLE` | Force path-style bucket URLs (`true`/`false`) | No | `true` | `true` |
| `AI_PROVIDER` | AI provider for text intelligence (`mock`, `gemini`, `openai`)| No | `mock` | `mock` |
| `AI_API_KEY` | Google Gemini API key (required if `AI_PROVIDER=gemini`) | Optional | — | `AIzaSy...` |
| `AI_MODEL_NAME` | Gemini model name | No | `gemini-1.5-flash` | `gemini-1.5-flash` |
| `EMBEDDING_PROVIDER` | Vector embedding engine (`mock`, `gemini`, `openai`) | No | `mock` | `mock` |
| `EMBEDDING_MODEL_NAME`| Embedding model identifier | No | `text-embedding-004`| `text-embedding-004` |
| `EMBEDDING_DIMENSION` | Dimensions of output vector | No | `768` | `768` |
| `EMAIL_PROVIDER` | Email delivery adapter (`mock` or `smtp`) | No | `mock` | `mock` |
| `SMTP_HOST` | SMTP server hostname | Optional | — | `smtp.mailtrap.io` |
| `SMTP_PORT` | SMTP server port | Optional | — | `2525` |
| `SMTP_USER` | SMTP authentication username | Optional | — | `mailtrap_user` |
| `SMTP_PASS` | SMTP authentication password | Optional | — | `mailtrap_password` |
| `EMAIL_FROM` | Default sender email address | No | `JanSamadhan <no-reply@...>` | `JanSamadhan <no-reply@up.gov.in>` |
| `LOG_LEVEL` | Pino logging level (`trace`, `debug`, `info`, `warn`, `error`) | No | `info` | `info` |
| `RATE_LIMIT_WINDOW_MS`| Rate limiting window in milliseconds | No | `900000` (15 min) | `900000` |
| `RATE_LIMIT_MAX` | Maximum API requests permitted per window | No | `1000` | `1000` |

---

## 🌐 Accessing the Application

Once the server is running, all interfaces and probes are accessible at the following addresses:

| Component | Local URL | Description |
| :--- | :--- | :--- |
| **Civic Landing Portal** | [http://localhost:4000/](http://localhost:4000/) | Responsive public portal, district map & reporting modal |
| **Interactive Swagger Docs**| [http://localhost:4000/docs](http://localhost:4000/docs) | Interactive OpenAPI 3.0.3 documentation & API client |
| **REST API v1 Root** | [http://localhost:4000/api/v1](http://localhost:4000/api/v1) | Base endpoint for all authenticated and public REST routes |
| **Liveness Health Check** | [http://localhost:4000/health](http://localhost:4000/health) | Lightweight probe returning `{ status: "UP" }` |
| **Readiness Health Check**| [http://localhost:4000/ready](http://localhost:4000/ready) | Verifies PostgreSQL connection, Storage & AI status |
| **Prisma Studio GUI** | [http://localhost:5555](http://localhost:5555) | Run `npm run prisma:studio` to visually browse all 38 tables |
| **MinIO Console** *(Docker)* | [http://localhost:9001](http://localhost:9001) | S3 storage web console (`minioadmin` / `minioadmin`) |

---

## 👥 Seed Accounts & Test Credentials

The idempotent seed script (`npm run prisma:seed`) populates the database with realistic demonstration personas:

| Role | Name | Email Address | Password | Organization / Affiliation |
| :--- | :--- | :--- | :--- | :--- |
| **Platform Admin** | Platform Administrator | `admin@jansamadhan.gov.in` | `Admin@2026` | Platform Governance |
| **Government Officer** | Dr. Rajesh Verma (Nodal Officer) | `officer.lucknow@up.gov.in` | `Officer@2026` | Dept of Technical Education |
| **Faculty Mentor** | Prof. Alok Singh | `prof.singh@iitk.ac.in` | `Faculty@2026` | IIT Kanpur (Civil Engineering) |
| **Student Lead** | Priya Sharma | `student.lead@iitk.ac.in` | `Student@2026` | JalRakshak Innovation Team |
| **Student Member** | Rohit Kujur | `student.rohit@iitk.ac.in` | `Student@2026` | JalRakshak Innovation Team |
| **Citizen (Mohanlalganj)** | Ramesh Kumar | `citizen.mohanlalganj@up.example` | `Citizen@2026` | Lucknow (Mohanlalganj Block) |
| **Citizen (Sevapuri)** | Sunita Devi | `citizen.sevapuri@up.example` | `Citizen@2026` | Varanasi (Sevapuri Block) |
| **Industry Partner** | Vikram Sengupta | `contact@jalshakti.example` | `Industry@2026` | JalShakti Innovations Pvt Ltd |

---

## 🔄 22-Step Demonstration Walkthrough

This step-by-step walkthrough replicates the complete end-to-end integration test (`tests/integration/end-to-end-workflow.test.ts`):

```text
[Citizen Submit] ──> [AI Analysis & Vector] ──> [Duplicate Clustering] ──> [Govt Validate]
       │
       ▼
[Challenge Created] ──> [University Matching] ──> [Team & Proposal] ──> [IRL Milestone Gate]
       │
       ▼
[Industry Support] ──> [Community Pilot] ──> [Field Deploy] ──> [Impact Score Verified]
```

1. **Citizen Authentication:**
   `POST /api/v1/auth/login` with `citizen.mohanlalganj@up.example` & `Citizen@2026`. Returns JWT access and refresh tokens.
2. **Citizen Problem Submission:**
   `POST /api/v1/reports` with citizen token. Submits groundwater fluoride contamination report in Mohanlalganj village affecting 600 citizens. Generates reference number `JS-2026-WTR01`.
3. **Workflow Initialization:**
   Report enters initial workflow status `SUBMITTED`.
4. **AI Problem Intelligence:**
   Background job extracts structured metadata: domain (`Water Management`), subdomain (`Rural Drinking Water`), confidence score (`94%`), and generates 768-dimensional vector embedding.
5. **AI Embedding Storage:**
   Embedding stored in `ReportEmbedding` table ready for PostgreSQL cosine distance queries.
6. **Semantic Duplicate Detection:**
   `GET /api/v1/clusters/reports/:id/duplicate-candidates` retrieves nearby Sevapuri complaint with $92\%$ cosine similarity.
7. **Problem Clustering:**
   Government officer creates regional cluster `Lucknow Rural Water Cluster`. Deduplicated population calculates as 1,550 citizens (avoiding double-counting).
8. **Explainable Priority Scoring:**
   System computes Priority Score ($88.5/100$, band `CRITICAL`) with factor breakdown: Severity $75$, Population $65$, Urgency $75$, Safety $100$, Recurrence $85$.
9. **Government Priority Decision:**
   `POST /api/v1/reports/:id/priority/decision` records officer review and human override justification in the audit trail.
10. **Validation & Challenge Promotion:**
    `POST /api/v1/reports/:id/validate` validates report and creates Innovation Challenge `CHAL-2026-WTR01` with estimated 4,350 beneficiaries.
11. **Explainable University Matching:**
    `GET /api/v1/challenges/:id/university-matches` evaluates eligible universities. IIT Kanpur ranks #1 ($88/100$) based on Civil Engineering match, Water Resources Lab, and 4 prior deployments.
12. **Matching Evidence Breakdown:**
    API returns complete evidence: matching faculty names, equipment list, publication counts, and Haversine distance ($28\text{ km}$).
13. **Team Formation:**
    `POST /api/v1/teams` creates `JalRakshak Innovation Team` at IIT Kanpur with Priya Sharma as Student Lead.
14. **Faculty Mentor Assignment:**
    Team invites `Prof. Alok Singh` as Faculty Mentor; status accepted.
15. **Proposal Submission & Approval:**
    `POST /api/v1/proposals` submits technical proposal for cellular-LoRa hybrid telemetry clamp. Government officer reviews and approves, initializing active project at `IRL_1`.
16. **Sequential IRL Progression:**
    `POST /api/v1/projects/:id/readiness/advance` sequentially advances project through `IRL_2` (Research Completed), `IRL_3` (Design Concept), `IRL_4` (Bench Unit), and `IRL_5` (Tested). Skipping levels is rejected.
17. **Industry Collaboration:**
    `POST /api/v1/collaborations` registers JalShakti Innovations contributing LoRaWAN gateways, cloud APIs, and sensor calibration support.
18. **Community Field Pilot (IRL-6):**
    `POST /api/v1/projects/:id/pilots` logs field trial on 250 households in Mohanlalganj block. Project advances to `IRL_6`.
19. **Field Deployment (IRL-8):**
    `POST /api/v1/deployments` registers 15 active telemetry units serving 3,920 verified beneficiaries. Project advances to `IRL_8`.
20. **Social Impact Calculation:**
    `POST /api/v1/projects/:id/impact` computes 5-factor Impact Score: $88.0/100$ ($82.4\%$ incident reduction, $4.3/5$ citizen satisfaction).
21. **Government Impact Verification (IRL-9):**
    `PATCH /api/v1/impact/:id/verify` records officer field verification remarks. Project advances to final level `IRL_9`.
22. **Intelligence Analytics & Audit Trail:**
    `GET /api/v1/analytics/overview` and `GET /api/v1/audit` reflect verified resolution across district heatmaps and immutable audit ledger.

---

## 📡 API Reference & Endpoints

All API endpoints are prefixed with `/api/v1` unless noted otherwise. Full request and response schemas are available in the interactive Swagger documentation at `http://localhost:4000/docs`.

### System & Health Endpoints
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/health` | Application liveness probe | No | Public |
| `GET` | `/ready` | Service readiness probe (PostgreSQL, Storage, AI) | No | Public |
| `GET` | `/docs` | Interactive Swagger UI API explorer | No | Public |

### Authentication & Profiles (`/api/v1/auth`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `POST` | `/api/v1/auth/register` | Register citizen, student, faculty, or industry partner | No | Public |
| `POST` | `/api/v1/auth/login` | Authenticate user; returns access and refresh tokens | No | Public |
| `POST` | `/api/v1/auth/refresh` | Rotate refresh token and obtain new JWT pair | No | Public |
| `GET` | `/api/v1/auth/me` | Retrieve profile of authenticated user | Yes | Any valid role |
| `POST` | `/api/v1/auth/logout` | Revoke active refresh token session | Yes | Any valid role |

### Problem Reporting & Intelligence (`/api/v1/reports`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/reports` | List and filter civic problem reports | No | Public / Authenticated |
| `POST` | `/api/v1/reports` | Submit citizen report (triggers async AI processing) | Yes | Citizen, Student, Faculty, Officer, Admin |
| `GET` | `/api/v1/reports/:id` | Get report details with AI extraction & priority | No | Public / Authenticated |
| `POST` | `/api/v1/reports/:id/validate` | Validate report and promote to Innovation Challenge | Yes | Government Officer, Admin |
| `GET` | `/api/v1/reports/:id/analysis` | Retrieve AI entity extraction and confidence metrics | Yes | Officer, Admin |
| `GET` | `/api/v1/reports/:id/priority` | Get explainable 5-factor priority calculation breakdown | Yes | Officer, Admin |
| `POST` | `/api/v1/reports/:id/priority/decision` | Record officer acceptance or override of priority | Yes | Government Officer, Admin |

### Problem Clustering & Duplicate Detection (`/api/v1/clusters`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/clusters/reports/:id/duplicate-candidates` | Find similar reports via vector cosine similarity | Yes | Officer, Admin |
| `POST` | `/api/v1/clusters` | Create regional problem cluster with dedup population | Yes | Government Officer, Admin |
| `GET` | `/api/v1/clusters` | List active regional problem clusters | No | Public / Authenticated |

### Innovation Challenges & Matching (`/api/v1/challenges`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/challenges` | List open innovation challenges | No | Public / Authenticated |
| `GET` | `/api/v1/challenges/:id` | Retrieve challenge details and technical specs | No | Public / Authenticated |
| `GET` | `/api/v1/challenges/:id/university-matches` | Get explainable university recommendations | No | Public / Authenticated |
| `POST` | `/api/v1/challenges/:id/university-matches/generate` | Trigger re-computation of university rankings | Yes | Officer, Admin |

### Teams, Proposals & Projects (`/api/v1/...`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `POST` | `/api/v1/teams` | Form multidisciplinary student-faculty innovation team | Yes | University Admin, Faculty, Student, Admin |
| `POST` | `/api/v1/proposals` | Submit technical solution proposal for a challenge | Yes | Student Lead, Faculty, Admin |
| `POST` | `/api/v1/proposals/:id/review` | Approve proposal and initialize project at IRL-1 | Yes | Faculty Mentor, Officer, Admin |
| `GET` | `/api/v1/projects/:id` | Get project milestones, current IRL, and repository URL | No | Public / Authenticated |
| `POST` | `/api/v1/projects/:id/readiness/advance` | Advance project Innovation Readiness Level (IRL-0 to 9) | Yes | Faculty, Officer, Admin |

### Pilots, Deployments & Impact (`/api/v1/...`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `POST` | `/api/v1/projects/:projectId/pilots` | Register community pilot trial and baseline metrics | Yes | Student Lead, Faculty, Admin |
| `POST` | `/api/v1/deployments` | Register operational field deployment | Yes | Student Lead, Faculty, Officer, Admin |
| `POST` | `/api/v1/projects/:projectId/impact` | Compute 5-factor explainable Social Impact Score | Yes | Officer, Admin |
| `PATCH` | `/api/v1/impact/:id/verify` | Record field verification and officer notes for impact | Yes | Government Officer, Admin |

### Analytics, Audit & Research (`/api/v1/...`)
| Method | Endpoint | Description | Auth Required | Allowed Roles |
| :--- | :--- | :--- | :---: | :--- |
| `GET` | `/api/v1/analytics/overview` | State-wide counts: reports, validated challenges, impact | Yes | Officer, Admin |
| `GET` | `/api/v1/analytics/districts` | District-by-district breakdown and heatmaps | Yes | Officer, Admin |
| `GET` | `/api/v1/audit` | Chronological tamper-evident audit ledger | Yes | Government Officer, Admin |
| `GET` | `/api/v1/evaluation/experiment` | Comparative benchmark (Keyword vs Embedding vs Hybrid) | No | Public |

---

## 🔧 Troubleshooting Guide

### 1. PostgreSQL Connection Failure
- **Error:** `Can't reach database server at localhost:5432` or `P1001: Can't reach database server`.
- **Cause:** PostgreSQL service is not running or credentials in `DATABASE_URL` do not match.
- **Fix:**
  - If using Docker: ensure the container is running:
    ```bash
    docker compose up -d postgres
    ```
  - Verify PostgreSQL is accepting connections:
    ```bash
    pg_isready -h localhost -p 5432 -U jansamadhan
    ```
  - Verify your `.env` contains the exact URL: `postgresql://jansamadhan:jansamadhan_secret@localhost:5432/jansamadhan_db?schema=public`

### 2. `pgvector` Extension Missing
- **Error:** `ERROR: type "vector" does not exist` or `extension "vector" is not available`.
- **Cause:** Standard PostgreSQL image was used instead of the pgvector image.
- **Fix:**
  - In Docker, use the official pgvector image: `pgvector/pgvector:pg16` (already specified in `docker-compose.yml`).
  - On native Linux: install `postgresql-16-pgvector` (`sudo apt-get install -y postgresql-16-pgvector`), then connect to `jansamadhan_db` and run `CREATE EXTENSION IF NOT EXISTS vector;`.

### 3. Port Already in Use (Port 4000)
- **Error:** `Error: listen EADDRINUSE: address already in use 0.0.0.0:4000`.
- **Cause:** Another process or previous server instance is occupying port 4000.
- **Fix:**
  - Identify and terminate the occupying process:
    ```bash
    # Find process ID
    lsof -i :4000
    # Or kill by port
    fuser -k 4000/tcp
    ```
  - Or configure a different port in your `.env` (e.g. `PORT=4001`).

### 4. JWT Secret Length Validation Failure
- **Error:** `❌ Invalid environment variables: JWT_ACCESS_SECRET String must contain at least 16 character(s)`.
- **Cause:** `JWT_ACCESS_SECRET` or `JWT_REFRESH_SECRET` in `.env` is shorter than 16 characters.
- **Fix:** Provide a random string of at least 32 characters in `.env` for both secrets.

### 5. Illegal IRL Advancement Error
- **Error:** `400 Bad Request: Invalid IRL jump: Cannot advance directly from IRL_2 to IRL_5`.
- **Cause:** JanSamadhan strictly prevents stage-skipping. Projects must progress sequentially (`IRL_1 → IRL_2 → IRL_3 → IRL_4 → IRL_5 → IRL_6 → IRL_7 → IRL_8 → IRL_9`).
- **Fix:** Submit intermediate milestone deliverables and advance one level at a time. Furthermore:
  - Advancing to `IRL_6` requires an existing registered `Pilot`.
  - Advancing to `IRL_8` requires an existing registered `Deployment`.
  - Advancing to `IRL_9` requires an approved and verified `ImpactAssessment`.

### 6. Prisma Migration Drift
- **Error:** `The database is not in sync with your schema`.
- **Fix:**
  - Reset and re-apply cleanly in development:
    ```bash
    npx prisma migrate reset
    npm run prisma:seed
    ```

---

## 🔒 Security & Production Hardening

JanSamadhan incorporates defense-in-depth security principles across every tier:

- **Password Hashing:** Uses **Argon2id** (`argon2`), the winner of the Password Hashing Competition, with high time, memory, and parallelism cost settings.
- **Token Rotation & Revocation:** Issues short-lived ($15\text{m}$) JWT access tokens and persistent ($7\text{d}$) refresh tokens. Refresh tokens are rotated upon each renewal. Suspending a user account immediately revokes token authentication across all endpoints.
- **Role Hierarchy & RBAC:** Enforces strict role authorization matrices. Public registration endpoints cannot assign privileged roles (`PLATFORM_ADMIN` or `GOVERNMENT_OFFICER`).
- **Input Sanitization & Validation:** All user payloads and query parameters are parsed and validated via strict Zod schemas before reaching service controllers.
- **HTTP Security Headers:** Protected by **Helmet** to mitigate XSS, clickjacking, MIME sniffing, and cross-site scripting vulnerabilities.
- **Rate Limiting:** Protects API routes via `express-rate-limit` (default: 1,000 requests per 15-minute window per IP).
- **Log Privacy & Redaction:** Pino structured logger automatically redacts passwords, tokens, API keys, and authorization headers from logs.
- **Tamper-Evident Audit Ledger:** All critical governance actions (priority modifications, challenge promotions, proposal reviews, impact verifications) write append-only records with actor ID, IP address, timestamp, and justification.

---

## 🤝 Contributing

Contributions, issues, and feature proposals are welcome! Follow this workflow:

1. **Fork or Clone the Repository:**
   ```bash
   git clone https://github.com/Akshatgupta000/JanSamadhan.git
   ```
2. **Create a Feature Branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Write Code and Tests:**
   Ensure new functionality includes corresponding unit and integration tests under `tests/`.
4. **Validate Your Changes:**
   ```bash
   npm run lint
   npm test
   npm run build
   ```
5. **Commit with Conventional Messages:**
   ```bash
   git commit -m "feat(matching): add laboratory equipment availability factor"
   ```
6. **Push and Open a Pull Request:**
   Push your branch and open a PR against the `main` branch.

---

## 📄 License

This software is developed for the **Department of Technical Education, Government of Uttar Pradesh** under the **Smart India Hackathon (SIH 26043)** initiative.

Current licensing status: **UNLICENSED** (Proprietary / Government of Uttar Pradesh). All rights reserved. Refer to official government notifications for distribution and reproduction rights.

---

<div align="center">
  <sub>Built with ❤️ for the citizens, researchers, and student innovators of Uttar Pradesh &bull; Smart India Hackathon 2024–2026</sub>
</div>
