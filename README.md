<h1 align="center">Spotify User Behavior Analysis</h1>
<p align="center"><b>Exploratory analytics · Engagement, retention and subscription behavior</b><br/>A spreadsheet-based business intelligence case study using 4,999 synthetic music-streaming records.</p>
<p align="center">Google Sheets · CSV · Exploratory data analysis · Dashboarding</p>

![Existing interactive dashboard screenshot](Dashboard.jpg)

## Interactive case study

Open the client-side dashboard locally using a static file server. It validates the dataset and computes all metrics at runtime, with filters for country, age band, subscription plan/status and device. No credentials or database are required.

```bash
node --test tests/analysis.test.mjs
python -m http.server 8080
```

Then open `http://localhost:8080`. The source CSV reconciles to **4,999 unique user IDs**, mean weekly listening **9.97 hours**, 3-month inactivity flag **21.5%**, and Active subscription status **84.6%**. These are descriptive synthetic-data metrics with the filtered user count as denominator.

## Business problem

A music-streaming service needs to understand how engagement, device preferences, subscriptions and inactivity differ across user segments. This case study demonstrates how exploratory analysis and a dashboard can turn a synthetic dataset into business questions and decision-support visualizations. It does **not** use actual Spotify user records or claim causal conclusions about Spotify.

## Data source

- [Spotify User Behavior and Pattern dataset (Kaggle)](https://www.kaggle.com/datasets/sahilislam007/spotify-user-behavior-and-pattern)
- [Repository CSV](spotify_user_behaviour_realistic_5000_rows.csv), 4,999 synthetic user records and 21 columns (the CSV filename says 5000; validation counts the actual records).
- Dashboard created in Google Sheets; [larger dashboard image](Dashboard.jpg) and [supporting screenshot](image.png) are checked into this repository.

## Data dictionary

| Dimension | Fields |
|---|---|
| Identity / demographics | user_id, country, age, signup_date |
| Subscription | subscription_type, subscription_status |
| Inactivity | months_inactive, inactive_3_months_flag |
| Advertisement | ad_interaction, ad_conversion_to_subscription |
| Engagement | avg_listening_hours_per_week, playlists_created, avg_skips_per_day, music_suggestion_rating_1_to_5 |
| Preferences | favorite_genre, most_liked_feature, desired_future_feature, primary_device |
| Derived segments | signup_year, age_group, listening_segment |

## Analysis workflow

```mermaid
flowchart LR
    D["Synthetic CSV"] --> C["Inspect types, nulls and categories"]
    C --> P["Pivot tables / aggregates"]
    P --> K["Engagement and retention KPIs"]
    P --> V["Country, device, age and genre breakdowns"]
    K --> H["Google Sheets dashboard"]
    V --> H
    H --> Q["Business questions and follow-up hypotheses"]
```

### Dashboard measures and questions

| Area | Analysis |
|---|---|
| Engagement | Total users, playlist creation, average weekly listening hours and skips per day |
| Retention | Subscription status and inactivity, including three-month inactivity flag |
| Monetization | Subscription plan distribution, ad interaction and conversion fields |
| Segmentation | Country, age band, device, genre and feature preferences |
| Product | Which experiences and features are frequently used or requested? |

Filters permit exploration by country, subscription status, age, genre and device. The original exploratory observations suggest investigating ad engagement, inactivity segments, playlist differences by country and device preferences. These patterns are descriptive, not causal or independently validated on real customers.

## Reproduce the analysis

1. Open the included CSV in Google Sheets or Excel.
2. Inspect the header row, data types, missing values and duplicates; convert signup dates to date format.
3. Build pivots grouped by country, age bands, device, subscription status and genre; use count, sum and average aggregations as appropriate.
4. Build KPI cards, grouped charts and filters using the example screenshot as a visual reference.
5. Reconcile totals to the source row count and document metric denominators. Do not interpret inactive subscriptions automatically as permanent churn or ad conversions as causal lift.

## Limitations

This is a synthetic educational dataset, not Spotify's internal telemetry. The repository includes the CSV and screenshots as well as a reproducible client-side dashboard and automated validation tests. More robust validation, cohort definitions and real consented data would be necessary for actual product decisions.

---

<p align="center"><sub>Shayantan Ghosh · Data analytics portfolio</sub></p>
