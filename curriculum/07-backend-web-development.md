<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 7: Backend Web Development

Design, secure and deploy web APIs with FastAPI.

**7 sections · 52 lectures · 9h 16m**

## S51 HTTP, REST and the Framework Landscape

**After this section you can:** Understand the web beneath the frameworks.  
**Prerequisites:** S30 Phase 3 Projects, S50 Database Performance, Security and Project.  
**Duration:** 1h 11m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S51-L01 | What happens when you open a URL | 10 | concept | Follow a request through DNS, TCP, TLS and HTTP | S30, S50 |
| S51-L02 | Methods, status codes and headers | 10 | live-coding | Choose correct methods and status codes | S51-L01 |
| S51-L03 | A tiny web server with only the standard library | 10 | live-coding | See what frameworks do for you | S51-L02 |
| S51-L04 | Designing a REST API | 11 | concept | Name resources and shape responses | S51-L03 |
| S51-L05 | Flask in one sitting | 11 | live-coding | Build a small application in Flask | S51-L04 |
| S51-L06 | Django in one sitting | 13 | live-coding | Build a small application with models and admin | S51-L05 |
| S51-L07 | Flask, Django or FastAPI? | 6 | concept | Choose a framework for a set of requirements | S51-L06 |

## S52 FastAPI Foundations

**After this section you can:** Build validated, documented endpoints.  
**Prerequisites:** S26 Asynchronous Programming with asyncio, S51 HTTP, REST and the Framework Landscape.  
**Duration:** 1h 26m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S52-L01 | Your first FastAPI application | 9 | live-coding | Serve and explore an endpoint | S26, S51 |
| S52-L02 | Path and query parameters | 10 | live-coding | Read typed values from a URL | S52-L01 |
| S52-L03 | Request bodies with Pydantic | 10 | live-coding | Validate incoming JSON | S52-L02 |
| S52-L04 | Pydantic validators and nested models | 10 | live-coding | Enforce rules across fields | S52-L03 |
| S52-L05 | Response models: what you expose | 9 | live-coding | Prevent internal fields from leaking | S52-L04 |
| S52-L06 | Errors and exception handlers | 10 | live-coding | Return consistent error responses | S52-L05 |
| S52-L07 | Dependency injection in FastAPI | 11 | live-coding | Share logic with Depends | S52-L06, S28-L04 |
| S52-L08 | async def or def? | 9 | live-coding | Choose correctly and avoid blocking the server | S52-L07 |
| S52-L09 | API documentation people can use | 8 | live-coding | Improve the generated OpenAPI documentation | S52-L08 |

## S53 Data-Driven APIs

**After this section you can:** Connect an API to a database and structure it to grow.  
**Prerequisites:** S52 FastAPI Foundations.  
**Duration:** 1h 28m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S53-L01 | Project structure: routers, services, repositories | 10 | live-coding | Organize an API by responsibility | S52 |
| S53-L02 | Settings from the environment | 7 | live-coding | Load typed configuration | S53-L01 |
| S53-L03 | Database sessions per request | 10 | live-coding | Manage a session with a dependency | S53-L02 |
| S53-L04 | CRUD: create and read | 10 | live-coding | Implement create and read endpoints | S53-L03 |
| S53-L05 | CRUD: update and delete | 10 | live-coding | Handle partial updates and missing records | S53-L04 |
| S53-L06 | Pagination, filtering and sorting | 12 | live-coding | Compare offset and cursor pagination | S53-L05 |
| S53-L07 | File uploads done safely | 10 | live-coding | Limit size, check content and store files safely | S53-L06 |
| S53-L08 | Middleware: around every request | 9 | live-coding | Add request IDs and timing | S53-L07 |
| S53-L09 | Testing API endpoints | 10 | live-coding | Test endpoints with overridden dependencies | S53-L08 |

## S54 Authentication, Authorization and API Security

**After this section you can:** Protect users and data.  
**Prerequisites:** S53 Data-Driven APIs.  
**Duration:** 1h 29m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S54-L01 | Who are you, and what may you do? | 7 | concept | Separate authentication from authorization | S53 |
| S54-L02 | Hashing passwords properly | 10 | live-coding | Store passwords with Argon2 | S54-L01 |
| S54-L03 | Sessions and tokens compared | 8 | concept | Weigh server sessions against tokens | S54-L02 |
| S54-L04 | JWT: what is inside a token | 10 | live-coding | Create and verify a signed token | S54-L03 |
| S54-L05 | Login, access tokens and refresh tokens | 13 | live-coding | Implement login with token rotation | S54-L04 |
| S54-L06 | Roles, permissions and ownership checks | 10 | live-coding | Stop users reaching each other's data | S54-L05 |
| S54-L07 | OAuth and OpenID Connect explained | 10 | concept | Follow the authorization code flow with PKCE | S54-L06 |
| S54-L08 | CORS, CSRF and security headers | 10 | live-coding | Configure browser protections correctly | S54-L07 |
| S54-L09 | API attacks and defences | 11 | live-coding | Find and fix common API flaws in a sample | S54-L08 |

## S55 Real Time, Background Work and Scale

**After this section you can:** Keep APIs responsive as usage grows.  
**Prerequisites:** S53 Data-Driven APIs.  
**Duration:** 0h 51m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S55-L01 | WebSockets: a two-way connection | 10 | live-coding | Exchange messages in real time | S53 |
| S55-L02 | Managing connected clients | 10 | live-coding | Broadcast and handle disconnection | S55-L01 |
| S55-L03 | Background tasks and job queues | 11 | live-coding | Choose between in-process tasks and a queue | S55-L02 |
| S55-L04 | Caching API responses | 10 | live-coding | Cache with Redis and HTTP headers | S55-L03, S49-L05 |
| S55-L05 | Rate limiting | 10 | live-coding | Limit requests with a shared counter | S55-L04 |

## S56 Production Deployment

**After this section you can:** Put an API on the internet properly.  
**Prerequisites:** S54 Authentication, Authorization and API Security, S55 Real Time, Background Work and Scale.  
**Duration:** 0h 50m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S56-L01 | What production changes | 8 | concept | List what differs from your laptop | S54, S55 |
| S56-L02 | Workers, reverse proxies and HTTPS | 10 | live-coding | Explain each layer before your application | S56-L01 |
| S56-L03 | Packaging an API in a container | 10 | live-coding | Build and run an image from a supplied Dockerfile | S56-L02 |
| S56-L04 | Health checks, graceful shutdown and migrations | 10 | live-coding | Release without dropping requests | S56-L03 |
| S56-L05 | Deploying to a cloud platform | 12 | live-coding | Publish an API and verify it | S56-L04 |

## S57 Phase 7 Projects

**After this section you can:** Build four backends of increasing difficulty.  
**Prerequisites:** S54 Authentication, Authorization and API Security, S55 Real Time, Background Work and Scale, S56 Production Deployment.  
**Duration:** 2h 01m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S57-L01 | I04 Task Management Backend: teams, projects, tasks | 15 | project | Model multi-user data and permissions | S54, S55, S56 |
| S57-L02 | I04 Task Management Backend: filters, activity and tests | 15 | project | Add search and an activity history | S57-L01 |
| S57-L03 | I07 Authentication Service: accounts and tokens | 16 | project | Build registration, login and token rotation | S57-L02 |
| S57-L04 | I07 Authentication Service: reset, lockout and audit | 15 | project | Add recovery without revealing accounts | S57-L03 |
| S57-L05 | I05 E-commerce REST API: catalog and cart | 15 | project | Model products, variants and carts | S57-L04 |
| S57-L06 | I05 E-commerce REST API: orders and stock | 16 | project | Place orders atomically and idempotently | S57-L05 |
| S57-L07 | I06 Real-Time Chat Server: rooms and presence | 15 | project | Manage rooms over WebSockets | S57-L06 |
| S57-L08 | I06 Real-Time Chat Server: history and scaling out | 14 | project | Share messages between processes with Redis | S57-L07 |
