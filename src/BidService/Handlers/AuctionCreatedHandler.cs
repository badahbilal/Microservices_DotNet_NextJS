using BiddingService.Data;
using BiddingService.Messages;
using BiddingService.Models;
using Contracts;
using Wolverine;

namespace BiddingService.Handlers;

public class AuctionCreatedHandler(IBidRepository repository, IMessageBus bus)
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

        var auctionEndUtc = new DateTimeOffset(
            DateTime.SpecifyKind(auction.AuctionEnd, DateTimeKind.Utc));

        await bus.ScheduleAsync(new CheckAuctionEnded(auction.Id), auctionEndUtc);
    }
}
