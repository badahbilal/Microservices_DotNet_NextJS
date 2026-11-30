using System.Globalization;
using BiddingService.Models;
using Grpc.Core;
using Grpc.Net.Client;
using GrpcAuctionService;

namespace BiddingService.Services;

public class GrpcAuctionClient(IConfiguration config)
{
    public Auction? GetAuction(string auctionId)
    {
        using var channel = GrpcChannel.ForAddress(config["GrpcAuctionServiceUrl"]!);
        var client = new GrpcAuction.GrpcAuctionClient(channel);
        var request = new GetAuctionRequest { Id = auctionId };

        try
        {
            var reply = client.GetAuction(request);

            return new Auction
            {
                Id = reply.Auction.Id,
                AuctionEnd = DateTime.Parse(
                    reply.Auction.AuctionEnd,
                    CultureInfo.InvariantCulture,
                    DateTimeStyles.RoundtripKind),
                Seller = reply.Auction.Seller,
                ReservePrice = reply.Auction.ReservePrice,
                Finished = reply.Auction.Finished
            };
        }
        catch (RpcException e) when (e.StatusCode == StatusCode.NotFound)
        {
            return null;
        }
    }
}
