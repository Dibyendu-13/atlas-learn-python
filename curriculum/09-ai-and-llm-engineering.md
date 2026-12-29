<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 9: AI and LLM Engineering

Build language-model applications that are grounded, tested and safe.

**6 sections · 38 lectures · 6h 58m**

## S64 LLM Foundations and APIs

**After this section you can:** Call language models reliably from Python.  
**Prerequisites:** S56 Production Deployment.  
**Duration:** 1h 10m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S64-L01 | How language models generate text | 10 | concept | Explain tokens, context and sampling | S56 |
| S64-L02 | What models get wrong | 8 | concept | Anticipate hallucination and outdated knowledge | S64-L01 |
| S64-L03 | A mock model first: learning without a bill | 9 | live-coding | Use the course's offline provider interface | S64-L02 |
| S64-L04 | Calling a real LLM API | 10 | live-coding | Send messages through a provider adapter | S64-L03 |
| S64-L05 | Streaming, errors and retries | 10 | live-coding | Handle partial output and failures | S64-L04 |
| S64-L06 | Prompt engineering that survives testing | 12 | live-coding | Improve a prompt against test cases | S64-L05 |
| S64-L07 | Structured outputs with Pydantic | 11 | live-coding | Turn text into validated objects | S64-L06 |

## S65 Embeddings and RAG

**After this section you can:** Ground answers in your own documents.  
**Prerequisites:** S47 PostgreSQL, Relationships and Queries, S58 NumPy and Pandas, S64 LLM Foundations and APIs.  
**Duration:** 1h 26m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S65-L01 | Embeddings: meaning as coordinates | 10 | live-coding | Compare texts by vector similarity | S47, S58, S64 |
| S65-L02 | Semantic search from scratch | 10 | live-coding | Rank documents with NumPy | S65-L01 |
| S65-L03 | Vector databases and pgvector | 11 | live-coding | Store and query vectors in PostgreSQL | S65-L02 |
| S65-L04 | M25 Semantic FAQ Search | 14 | project | Match questions to answers with a no-match threshold | S65-L03 |
| S65-L05 | RAG: retrieve, then answer | 11 | live-coding | Build a minimal RAG pipeline | S65-L04 |
| S65-L06 | Chunking documents | 10 | live-coding | Compare chunking strategies by measurement | S65-L05 |
| S65-L07 | Hybrid search and reranking | 10 | live-coding | Combine keyword and vector results | S65-L06 |
| S65-L08 | Citations and saying "I don't know" | 10 | live-coding | Ground each answer in a source | S65-L07 |

## S66 LangChain and LangGraph

**After this section you can:** Use orchestration frameworks with judgement.  
**Prerequisites:** S65 Embeddings and RAG.  
**Duration:** 0h 48m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S66-L01 | Do you need a framework? | 6 | concept | Weigh direct API calls against a framework | S65 |
| S66-L02 | LangChain essentials | 11 | live-coding | Compose models, prompts and retrievers | S66-L01 |
| S66-L03 | LangGraph: workflows as graphs | 11 | live-coding | Define state, nodes and edges | S66-L02 |
| S66-L04 | Branches, loops and checkpoints | 11 | live-coding | Resume a workflow after interruption | S66-L03 |
| S66-L05 | Human approval steps | 9 | live-coding | Pause a graph for a decision | S66-L04 |

## S67 Tools, Agents, MCP and Memory

**After this section you can:** Let models act within limits you control.  
**Prerequisites:** S66 LangChain and LangGraph.  
**Duration:** 1h 01m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S67-L01 | Tool calling: the model asks, your code acts | 11 | live-coding | Expose a function to a model safely | S66 |
| S67-L02 | The agent loop from scratch | 12 | live-coding | Build an agent with a step limit | S67-L01 |
| S67-L03 | Workflow or agent? | 7 | concept | Choose the simplest reliable design | S67-L02 |
| S67-L04 | Model Context Protocol explained | 9 | concept | Describe hosts, clients, servers, tools and resources | S67-L03 |
| S67-L05 | Building an MCP server | 12 | live-coding | Publish tools through MCP | S67-L04 |
| S67-L06 | Conversation state and long-term memory | 10 | live-coding | Store, trim and retrieve memory | S67-L05 |

## S68 LLM Evaluation, Safety and Production

**After this section you can:** Prove quality, limit harm and control cost.  
**Prerequisites:** S67 Tools, Agents, MCP and Memory.  
**Duration:** 1h 03m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S68-L01 | Evaluation sets: tests for fuzzy output | 11 | live-coding | Build an evaluation set from real failures | S67 |
| S68-L02 | Automatic graders and their limits | 10 | live-coding | Check a model grader against human labels | S68-L01 |
| S68-L03 | Prompt injection: attack your own app | 11 | live-coding | Demonstrate direct and indirect injection | S68-L02 |
| S68-L04 | Guardrails and least privilege | 10 | live-coding | Limit damage when a model is fooled | S68-L03 |
| S68-L05 | Cost and latency | 10 | live-coding | Reduce spending by measuring tokens and caching | S68-L04 |
| S68-L06 | A production AI architecture | 11 | concept | Design an AI service with tracing and fallbacks | S68-L05 |

## S69 Phase 9 Projects

**After this section you can:** Build three complete AI applications.  
**Prerequisites:** S68 LLM Evaluation, Safety and Production.  
**Duration:** 1h 30m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S69-L01 | I08 Document Q&A: ingestion and retrieval | 15 | project | Index documents and measure retrieval | S68 |
| S69-L02 | I08 Document Q&A: cited answers and evaluation | 15 | project | Answer with sources and test for grounding | S69-L01 |
| S69-L03 | I09 Research Agent: plan, search, read | 16 | project | Orchestrate research over a local corpus | S69-L02 |
| S69-L04 | I09 Research Agent: reports you can check | 13 | project | Verify claims against collected sources | S69-L03 |
| S69-L05 | I10 Support Agent: tools and policies | 16 | project | Connect tools under explicit business rules | S69-L04 |
| S69-L06 | I10 Support Agent: escalation and evaluation | 15 | project | Hand over to people at the right moment | S69-L05 |
