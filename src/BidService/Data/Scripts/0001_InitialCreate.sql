CREATE TABLE IF NOT EXISTS auctions (
    id TEXT PRIMARY KEY,
    auctionend TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    seller TEXT NOT NULL,
    reserveprice INTEGER NOT NULL,
    finished BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS bids (
    id TEXT PRIMARY KEY,
    auctionid TEXT NOT NULL,
    bidder TEXT NOT NULL,
    bidtime TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    amount INTEGER NOT NULL,
    bidstatus INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_bids_auctionid ON bids (auctionid);
