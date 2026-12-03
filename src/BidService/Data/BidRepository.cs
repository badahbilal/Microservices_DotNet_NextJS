using BiddingService.DTOs;
using BiddingService.Models;
using Dapper;
using Mapster;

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

    public async Task<BidDto> InsertBidAsync(Bid bid)
    {
        await dbContext.DbConnection.ExecuteAsync(
            """
            INSERT INTO bids (id, auctionid, bidder, bidtime, amount, bidstatus)
            VALUES (@Id, @AuctionId, @Bidder, @BidTime, @Amount, @BidStatus)
            """,
            bid);

        return bid.Adapt<BidDto>();
    }

    public async Task<IEnumerable<BidDto>> GetBidsForAuctionAsync(string auctionId)
    {
        var bids = await dbContext.DbConnection.QueryAsync<Bid>(
            """
            SELECT * FROM bids
            WHERE auctionid = @auctionId
            ORDER BY bidtime DESC
            """,
            new { auctionId });

        return bids.Adapt<IEnumerable<BidDto>>();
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

    public async Task MarkAuctionFinishedAsync(string auctionId)
    {
        await dbContext.DbConnection.ExecuteAsync(
            """
            UPDATE auctions
            SET finished = TRUE
            WHERE id = @auctionId
            """,
            new { auctionId });
    }

    public async Task<Bid?> GetWinningBidAsync(string auctionId)
    {
        return await dbContext.DbConnection.QuerySingleOrDefaultAsync<Bid>(
            """
            SELECT * FROM bids
            WHERE auctionid = @auctionId
              AND bidstatus = @accepted
            ORDER BY amount DESC
            LIMIT 1
            """,
            new
            {
                auctionId,
                accepted = (int)BidStatus.Accepted
            });
    }
}
