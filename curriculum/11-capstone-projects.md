<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Capstone Projects

Combine everything in five portfolio-ready systems.

**5 sections · 25 lectures · 6h 20m**

## S75 Capstone 1: Personal Finance and Expense Management API

**After this section you can:** Ship a complete, multi-user finance API.  
**Prerequisites:** S57 Phase 7 Projects, S74 Observability and Application Security.  
**Duration:** 1h 15m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S75-L01 | C1 Requirements and architecture | 11 | project | Turn a product brief into a design | S57, S74 |
| S75-L02 | C1 Accounts, transactions and money rules | 16 | project | Model money exactly and enforce ownership | S75-L01 |
| S75-L03 | C1 Budgets, recurring items and reports | 16 | project | Implement reporting in SQL | S75-L02 |
| S75-L04 | C1 CSV import and a simple web client | 16 | project | Import statements idempotently and display results | S75-L03 |
| S75-L05 | C1 Tests, hardening and deployment | 16 | project | Release with CI, security checks and monitoring | S75-L04 |

## S76 Capstone 2: Intelligent Business Automation Platform

**After this section you can:** Automate document-driven business work with human oversight.  
**Prerequisites:** S45 Phase 5 Projects, S69 Phase 9 Projects, S75 Capstone 1: Personal Finance and Expense Management API.  
**Duration:** 1h 16m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S76-L01 | C2 Requirements and workflow design | 11 | project | Define triggers, steps and approvals | S45, S69, S75 |
| S76-L02 | C2 The workflow engine | 17 | project | Execute and resume persistent workflows | S76-L01 |
| S76-L03 | C2 Connectors: files, email and APIs | 16 | project | Build interchangeable integrations with mocks | S76-L02 |
| S76-L04 | C2 AI extraction with human review | 16 | project | Extract fields and route low-confidence cases | S76-L03 |
| S76-L05 | C2 Audit trail, tests and deployment | 16 | project | Make every action traceable | S76-L04 |

## S77 Capstone 3: E-commerce Backend with Payments

**After this section you can:** Take an order from cart to confirmed payment.  
**Prerequisites:** S57 Phase 7 Projects, S75 Capstone 1: Personal Finance and Expense Management API.  
**Duration:** 1h 16m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S77-L01 | C3 Requirements, architecture and threat model | 12 | project | Identify money and data risks early | S57, S75 |
| S77-L02 | C3 Integrating authentication and roles | 14 | project | Reuse the authentication service | S77-L01 |
| S77-L03 | C3 Payments: intents and a mock gateway | 17 | project | Implement a payment state machine | S77-L02 |
| S77-L04 | C3 Webhooks, refunds and reconciliation | 17 | project | Process duplicate and late events correctly | S77-L03 |
| S77-L05 | C3 Load tests and deployment | 16 | project | Find a bottleneck before customers do | S77-L04 |

## S78 Capstone 4: Machine Learning Prediction Service

**After this section you can:** Operate a model as a maintained product.  
**Prerequisites:** S63 Shipping Models and Phase 8 Projects, S75 Capstone 1: Personal Finance and Expense Management API.  
**Duration:** 1h 14m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S78-L01 | C4 Requirements, data and baseline | 12 | project | Define success before modeling | S63, S75 |
| S78-L02 | C4 A reproducible training pipeline | 16 | project | Produce versioned models with one command | S78-L01 |
| S78-L03 | C4 The prediction API | 15 | project | Serve, validate and log predictions | S78-L02 |
| S78-L04 | C4 Drift, monitoring and retraining | 16 | project | Detect when a model goes stale | S78-L03 |
| S78-L05 | C4 Tests, model card and deployment | 15 | project | Release with documented limits | S78-L04 |

## S79 Capstone 5: Agentic AI Knowledge Assistant

**After this section you can:** Deliver a grounded, evaluated AI assistant.  
**Prerequisites:** S69 Phase 9 Projects, S75 Capstone 1: Personal Finance and Expense Management API.  
**Duration:** 1h 19m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S79-L01 | C5 Requirements, architecture and evaluation plan | 13 | project | Decide how quality will be proven | S69, S75 |
| S79-L02 | C5 Ingestion and permission-aware retrieval | 17 | project | Return only documents a user may read | S79-L01 |
| S79-L03 | C5 The agent graph: route, retrieve, act, answer | 17 | project | Build a bounded agent with tools | S79-L02 |
| S79-L04 | C5 Injection defences and evaluation gates | 16 | project | Block releases that lower quality | S79-L03 |
| S79-L05 | C5 Tracing, cost control and deployment | 16 | project | Operate the assistant within a budget | S79-L04 |
