using BiddingService.Models;
using Dapper;

namespace BiddingService.Data;

public class BidRepository(BidDbContext dbContext) : IBidRepository
{
    public async Task<Auction?> GetAuctionAsync(string auctionId)
    {
        return await dbContext.DbConnection.QuerySingleOrDefaultAsync<Auction>(
            "SELECT * FROM auctions WHERE id = @auctionId",
            new { auctionId });
    }

    public async Task<Bid?> GetHighestBidAsync(string auctionId)
    {
        return await dbContext.DbConnection.QuerySingleOrDefaultAsync<Bid>(
            """
            SELECT * FROM bids
            WHERE auctionid = @auctionId
              AND bidstatus IN (@accepted, @acceptedBelowReserve)
            ORDER BY amount DESC
            LIMIT 1
            """,
            new
            {
                auctionId,
                accepted = (int)BidStatus.Accepted,
                acceptedBelowReserve = (int)BidStatus.AcceptedBelowReserve
            });
    }

    public async Task<Bid> InsertBidAsync(Bid bid)
    {
        await dbContext.DbConnection.ExecuteAsync(
            """
            INSERT INTO bids (id, auctionid, bidder, bidtime, amount, bidstatus)
            VALUES (@Id, @AuctionId, @Bidder, @BidTime, @Amount, @BidStatus)
            """,
            bid);

        return bid;
    }

    public async Task<IEnumerable<Bid>> GetBidsForAuctionAsync(string auctionId)
    {
        return await dbContext.DbConnection.QueryAsync<Bid>(
            """
            SELECT * FROM bids
            WHERE auctionid = @auctionId
            ORDER BY bidtime DESC
            """,
            new { auctionId });
    }

    public async Task<Auction> CreateAuctionAsync(Auction auction)
    {
        await dbContext.DbConnection.ExecuteAsync(
            """
            INSERT INTO auctions (id, auctionend, seller, reserveprice)
            VALUES (@Id, @AuctionEnd, @Seller, @ReservePrice)
            """,
            auction);

        return auction;
    }
}
