using AuctionService.Entities;

namespace AuctionService.Tests
{
    public class AuctionEntityTest
    {
        // Convention : Method_Scenario_ExpectedBehavior
        [Fact]
        public void HasReservePrice_WithReserveGreaterThanZero_ReturnsTrue()
        {
            // Arrange
            var auction = new Auction
            {
                Id = "a",
                ReservePrice = 100,
                Seller = "seller",
            };

            // Act
            var result = auction.HasReservePrice();

            // Assert
            Assert.True(result);
        }

        // Convention : Method_Scenario_ExpectedBehavior
        [Fact]
        public void HasReservePrice_WithNoReserve_ReturnsFalse()
        {
            // Arrange
            var auction = new Auction
            {
                Id = "a",
                Seller = "seller",
            };

            // Act
            var result = auction.HasReservePrice();

            // Assert
            Assert.False(result);
        }
    }
}
