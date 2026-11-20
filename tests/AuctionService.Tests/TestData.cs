using AuctionService.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace AuctionService.Tests
{
    internal static class TestData
    {
        public static Auction CreateAuction(Action<Auction>? configure = null)
        {
            var auction = new Auction
            {
                Id = Guid.NewGuid().ToString(),
                ReservePrice = 100,
                Seller = "seller",
                Status = Status.Live,
                Item = new Item
                {
                    Make = "Ford",
                    Model = "Mustang",
                    Year = 2020,
                    Mileage = 15000,
                    Color = "Red",
                    Description = "Test Description",
                    ImageUrl = "https://example.com/image.jpg"
                }
            };

            configure?.Invoke(auction);
            return auction;
        }
    }
}
