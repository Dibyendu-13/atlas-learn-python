<!-- Generated from curriculum/data by tools/bootcamp.py. Do not edit. -->

# Phase 8: Data Science and Machine Learning

Analyze data and train, evaluate and ship models honestly.

**6 sections · 39 lectures · 6h 52m**

## S58 NumPy and Pandas

**After this section you can:** Handle tabular data efficiently.  
**Prerequisites:** S20 Phase 2 Projects.  
**Duration:** 1h 17m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S58-L01 | Why arrays are fast | 9 | live-coding | Compare a loop with a vectorized operation | S20 |
| S58-L02 | Indexing, slicing and masks | 10 | live-coding | Select array data without loops | S58-L01 |
| S58-L03 | Broadcasting | 10 | live-coding | Predict the result shape of an operation | S58-L02 |
| S58-L04 | Series and DataFrames | 10 | live-coding | Load and inspect a dataset | S58-L03 |
| S58-L05 | Selecting and filtering rows and columns | 10 | live-coding | Use loc and iloc correctly | S58-L04 |
| S58-L06 | Grouping and aggregating | 10 | live-coding | Summarize data by group | S58-L05 |
| S58-L07 | Joining and reshaping tables | 10 | live-coding | Merge and pivot datasets | S58-L06 |
| S58-L08 | Copy-on-Write and method chaining | 8 | live-coding | Write pandas code free of chained assignment | S58-L07 |

## S59 Cleaning, Exploring and Visualizing Data

**After this section you can:** Turn raw data into trustworthy insight.  
**Prerequisites:** S58 NumPy and Pandas.  
**Duration:** 1h 18m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S59-L01 | Missing, duplicated and wrong data | 11 | live-coding | Choose and justify a cleaning strategy | S58 |
| S59-L02 | Types, categories and dates | 9 | live-coding | Convert columns to useful types | S59-L01 |
| S59-L03 | Charts with Matplotlib | 10 | live-coding | Build a chart from figure and axes | S59-L02 |
| S59-L04 | Statistical charts with Seaborn | 10 | live-coding | Compare distributions and groups | S59-L03 |
| S59-L05 | Choosing an honest chart | 8 | concept | Avoid misleading scales and chart types | S59-L04 |
| S59-L06 | Exploratory analysis, start to finish | 14 | live-coding | Move from question to evidence | S59-L05 |
| S59-L07 | M23 Sales Analytics: clean, explore, explain | 16 | project | Deliver findings a manager can act on | S59-L06 |

## S60 Statistics and Probability for Developers

**After this section you can:** Reason about uncertainty without heavy mathematics.  
**Prerequisites:** S58 NumPy and Pandas.  
**Duration:** 0h 49m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S60-L01 | Averages, spread and outliers | 9 | live-coding | Choose summaries that suit the data | S58 |
| S60-L02 | Distributions you will meet | 10 | live-coding | Recognize common shapes by simulation | S60-L01 |
| S60-L03 | Probability and Bayes with real examples | 10 | live-coding | Update a belief from evidence | S60-L02 |
| S60-L04 | Sampling and confidence intervals | 10 | live-coding | Estimate uncertainty with the bootstrap | S60-L03 |
| S60-L05 | Correlation, causation and A/B tests | 10 | live-coding | Interpret an experiment carefully | S60-L04 |

## S61 Supervised Learning with scikit-learn

**After this section you can:** Train models that generalize to new data.  
**Prerequisites:** S59 Cleaning, Exploring and Visualizing Data, S60 Statistics and Probability for Developers.  
**Duration:** 1h 20m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S61-L01 | What machine learning is, and is not | 8 | concept | Decide whether a problem needs learning | S59, S60 |
| S61-L02 | Train and test: the golden rule | 10 | live-coding | Split data and explain leakage | S61-L01 |
| S61-L03 | Linear regression | 11 | live-coding | Fit and interpret a line | S61-L02 |
| S61-L04 | Logistic regression | 10 | live-coding | Predict and interpret probabilities | S61-L03 |
| S61-L05 | Decision trees | 10 | live-coding | Read and limit a tree | S61-L04 |
| S61-L06 | Random forests | 10 | live-coding | Explain why many trees beat one | S61-L05 |
| S61-L07 | Overfitting and underfitting | 10 | live-coding | Diagnose both with learning curves | S61-L06 |
| S61-L08 | Pipelines: preprocessing without leakage | 11 | live-coding | Combine preparation and model | S61-L07 |

## S62 Evaluation, Features and Clustering

**After this section you can:** Improve models and judge them fairly.  
**Prerequisites:** S61 Supervised Learning with scikit-learn.  
**Duration:** 0h 50m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S62-L01 | Regression metrics | 8 | live-coding | Report error in useful units | S61 |
| S62-L02 | Precision, recall and the cost of being wrong | 11 | live-coding | Choose a metric and threshold from consequences | S62-L01 |
| S62-L03 | Cross-validation and tuning | 10 | live-coding | Compare models without fooling yourself | S62-L02 |
| S62-L04 | Feature engineering | 11 | live-coding | Create and test useful features | S62-L03 |
| S62-L05 | Clustering with k-means | 10 | live-coding | Group unlabeled data and question the groups | S62-L04 |

## S63 Shipping Models and Phase 8 Projects

**After this section you can:** Serve a model and complete three projects.  
**Prerequisites:** S56 Production Deployment, S62 Evaluation, Features and Clustering.  
**Duration:** 1h 18m

| ID | Lecture | Min | Type | You will be able to | Requires |
|---|---|---:|---|---|---|
| S63-L01 | Saving models safely | 9 | live-coding | Persist a model and explain pickle risks | S56, S62 |
| S63-L02 | Serving predictions with FastAPI | 11 | live-coding | Validate input and return predictions | S63-L01 |
| S63-L03 | M21 House Price Prediction: baseline to forest | 16 | project | Beat a baseline with evidence | S63-L02 |
| S63-L04 | M21 House Price Prediction: errors and limits | 12 | project | Explain where a model fails | S63-L03 |
| S63-L05 | M22 Customer Segmentation: groups that mean something | 15 | project | Turn clusters into usable descriptions | S63-L04 |
| S63-L06 | M24 Spam Classifier: text into numbers | 15 | project | Build and evaluate a text classifier | S63-L05 |
