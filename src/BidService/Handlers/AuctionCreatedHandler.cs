using BiddingService.Data;
using BiddingService.Models;
using Contracts;

namespace BiddingService.Handlers;

public class AuctionCreatedHandler(IBidRepository repository)
{
    public async Task Handle(AuctionCreated message)
    {
        var auction = new Auction
        {
            Id = message.Id,
            AuctionEnd = message.AuctionEnd,
            Seller = message.Seller,
            ReservePrice = message.ReservePrice
        };

        await repository.CreateAuctionAsync(auction);
    }
}
