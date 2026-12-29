<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 5: Python Automation

Automate the repetitive work found in real offices.

**6 sections · 35 lectures · 5h 55m**

## S40 Files, the System and Command-Line Tools

**After this section you can:** Automate files and package scripts as proper commands.  
**Prerequisites:** S20 Phase 2 Projects.  
**Duration:** 1h 01m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S40-L01 | Automation mindset: what is worth automating? | 6 | concept | Estimate whether a task repays automation | S20 |
| S40-L02 | Environment, processes and subprocess | 10 | live-coding | Run external programs without shell injection | S40-L01 |
| S40-L03 | Finding, renaming and archiving files | 10 | live-coding | Batch-process files with a dry run | S40-L02 |
| S40-L04 | Watching a folder for changes | 8 | live-coding | React to new files by polling safely | S40-L03 |
| S40-L05 | Command-line arguments with argparse | 9 | live-coding | Parse arguments using the standard library | S40-L04 |
| S40-L06 | Better CLIs with Typer | 10 | live-coding | Build a multi-command tool from type hints | S40-L05 |
| S40-L07 | Exit codes, help text and progress bars | 8 | live-coding | Make a tool behave well for people and scripts | S40-L06 |

## S41 Spreadsheets, PDFs and Reports

**After this section you can:** Read, create and combine office documents.  
**Prerequisites:** S40 Files, the System and Command-Line Tools.  
**Duration:** 1h 00m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S41-L01 | Reading spreadsheets with openpyxl | 10 | live-coding | Extract typed rows from a workbook | S40 |
| S41-L02 | Writing formatted workbooks | 10 | live-coding | Create styled sheets with formulas and charts | S41-L01 |
| S41-L03 | Cleaning a messy workbook | 10 | live-coding | Normalize inconsistent spreadsheet data | S41-L02 |
| S41-L04 | Reading, merging and splitting PDFs | 10 | live-coding | Manipulate PDFs and recognize scanned pages | S41-L03 |
| S41-L05 | Creating PDFs from data | 10 | live-coding | Generate a paginated PDF | S41-L04 |
| S41-L06 | Report templates with Jinja | 10 | live-coding | Separate report layout from data | S41-L05 |

## S42 Email and REST APIs

**After this section you can:** Exchange data with other systems reliably.  
**Prerequisites:** S40 Files, the System and Command-Line Tools.  
**Duration:** 0h 47m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S42-L01 | Composing email in Python | 9 | live-coding | Build a message with text, HTML and attachments | S40 |
| S42-L02 | Sending safely with a local test server | 9 | live-coding | Send mail in development without reaching real people | S42-L01 |
| S42-L03 | Calling REST APIs | 10 | live-coding | Send requests and parse responses | S42-L02, S30-L01 |
| S42-L04 | API keys, headers and environment variables | 8 | live-coding | Authenticate without putting secrets in code | S42-L03 |
| S42-L05 | Pagination, rate limits and retries | 11 | live-coding | Fetch complete datasets politely | S42-L04 |

## S43 Web Scraping and Browser Automation

**After this section you can:** Collect web data responsibly.  
**Prerequisites:** S42 Email and REST APIs.  
**Duration:** 0h 56m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S43-L01 | Before you scrape: law, terms and manners | 7 | concept | Decide whether scraping a site is acceptable | S42 |
| S43-L02 | How a web page is built | 7 | concept | Read HTML structure and find selectors | S43-L01 |
| S43-L03 | Extracting data with BeautifulSoup | 11 | live-coding | Parse a practice site into records | S43-L02 |
| S43-L04 | Crawling several pages | 10 | live-coding | Follow links with delays and deduplication | S43-L03 |
| S43-L05 | Browser automation with Playwright | 11 | live-coding | Control a browser with reliable locators | S43-L04 |
| S43-L06 | Forms, waiting and screenshots | 10 | live-coding | Automate a form on a local practice site | S43-L05 |

## S44 Scheduling, Logging and Recovery

**After this section you can:** Run automation unattended and learn when it fails.  
**Prerequisites:** S41 Spreadsheets, PDFs and Reports, S43 Web Scraping and Browser Automation.  
**Duration:** 0h 47m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S44-L01 | Logging instead of printing | 10 | live-coding | Configure levels, handlers and formats | S41, S43 |
| S44-L02 | Error recovery: retry, skip, alert, stop | 10 | live-coding | Choose a recovery policy for each failure | S44-L01 |
| S44-L03 | Idempotent jobs: safe to run twice | 9 | live-coding | Design a job that repeats without damage | S44-L02 |
| S44-L04 | Scheduling with cron and Task Scheduler | 10 | live-coding | Schedule a script on any operating system | S44-L03 |
| S44-L05 | Scheduling inside Python | 8 | live-coding | Run periodic jobs from one process | S44-L04 |

## S45 Phase 5 Projects

**After this section you can:** Deliver four automation tools.  
**Prerequisites:** S41 Spreadsheets, PDFs and Reports, S43 Web Scraping and Browser Automation, S44 Scheduling, Logging and Recovery.  
**Duration:** 1h 24m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S45-L01 | M16 Job Listing Tracker: collect and deduplicate | 15 | project | Collect listings from a local sample site | S41, S43, S44 |
| S45-L02 | M16 Job Listing Tracker: changes and alerts | 12 | project | Report only what is new | S45-L01 |
| S45-L03 | M17 Automated Report Generator: from CSV to PDF | 16 | project | Build a templated report from raw data | S45-L02 |
| S45-L04 | M18 Website Monitor: checks and history | 14 | project | Record uptime and response times concurrently | S45-L03 |
| S45-L05 | M18 Website Monitor: alerts without noise | 11 | project | Alert on state changes only | S45-L04 |
| S45-L06 | M19 Spreadsheet Processor: validate, merge, summarize | 16 | project | Merge workbooks and report rejected rows | S45-L05 |
