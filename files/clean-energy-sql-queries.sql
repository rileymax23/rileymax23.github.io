-- SQL Server queries.

-- 1. Sets up the database and tables (ran once only)
CREATE DATABASE CleanEnergy;
GO
USE CleanEnergy;
GO

CREATE TABLE securities (
    ticker      VARCHAR(10) PRIMARY KEY,
    company     VARCHAR(60) NOT NULL,
    peer_group  VARCHAR(30) NOT NULL
);

CREATE TABLE daily_prices (
    ticker      VARCHAR(10) NOT NULL,
    price_date  DATE        NOT NULL,
    close_price FLOAT,
    adj_close   FLOAT,
    volume      BIGINT,
    PRIMARY KEY (ticker, price_date)
);

CREATE TABLE treasury_yields (
    series_id   VARCHAR(10) NOT NULL,
    yield_date  DATE        NOT NULL,
    yield_pct   FLOAT,
    PRIMARY KEY (series_id, yield_date)
);

INSERT INTO securities (ticker, company, peer_group) VALUES
('FSLR', 'First Solar', 'Manufacturer'),
('ENPH', 'Enphase Energy', 'Manufacturer'),
('SEDG', 'SolarEdge', 'Manufacturer'),
('CSIQ', 'Canadian Solar', 'Manufacturer'),
('NEE', 'NextEra Energy', 'Developer / owner'),
('CWEN', 'Clearway Energy', 'Developer / owner'),
('ORA', 'Ormat Technologies', 'Developer / owner'),
('RUN', 'Sunrun', 'Developer / owner'),
('ICLN', 'iShares Global Clean Energy ETF', 'Sector fund'),
('TAN', 'Invesco Solar ETF', 'Sector fund'),
('SPY', 'SPDR S&P 500 ETF', 'Benchmark');
GO

-- 2. Checks the loaded prices (after running 2nd python file to set up CSV files in SQL)
USE CleanEnergy;
GO

SELECT ticker, MIN(price_date) AS first_day, MAX(price_date) AS last_day,
       COUNT(*) AS days
FROM daily_prices
GROUP BY ticker;
GO

-- 3. Monthly returns 
CREATE OR ALTER VIEW v_monthly_returns AS
WITH month_ends AS (
    -- number the days in each month, last trading day first
    SELECT ticker,
           EOMONTH(price_date) AS month_end,
           adj_close,
           ROW_NUMBER() OVER (
               PARTITION BY ticker, EOMONTH(price_date)
               ORDER BY price_date DESC) AS rn
    FROM daily_prices
),
stock_returns AS (
    -- keep the last day, compare it with the month before
    SELECT ticker, month_end,
           adj_close / LAG(adj_close) OVER (
               PARTITION BY ticker ORDER BY month_end) - 1 AS monthly_return
    FROM month_ends
    WHERE rn = 1
),
tbill AS (
    -- average T-bill yield for the month, turned into a monthly rate
    SELECT EOMONTH(yield_date) AS month_end,
           AVG(yield_pct) / 100 / 12 AS rf_monthly
    FROM treasury_yields
    WHERE series_id = 'DTB3'
    GROUP BY EOMONTH(yield_date)
)
SELECT r.ticker, s.company, s.peer_group, r.month_end,
       r.monthly_return, t.rf_monthly,
       r.monthly_return - t.rf_monthly AS excess_return
FROM stock_returns r
JOIN securities s ON s.ticker = r.ticker
JOIN tbill t ON t.month_end = r.month_end
WHERE r.monthly_return IS NOT NULL;
GO

-- 4. Yearly returns
SELECT ticker,
       YEAR(month_end) AS return_year,
       EXP(SUM(LOG(1 + monthly_return))) - 1 AS yearly_return
FROM v_monthly_returns
GROUP BY ticker, YEAR(month_end)
ORDER BY ticker, return_year;
GO

-- 5. Months per ticker (checked for 120 each)
SELECT ticker, COUNT(*) AS months
FROM v_monthly_returns
GROUP BY ticker;
GO
