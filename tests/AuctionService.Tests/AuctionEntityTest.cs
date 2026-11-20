namespace AuctionService.Tests
{
    public class AuctionEntityTest
    {
        // Convention : Method_Scenario_ExpectedBehavior
        // Test for the HasReservePrice method when the reserve price is greater than zero
        [Fact]
        public void HasReservePrice_WithReserveGreaterThanZero_ReturnsTrue()
        {
            // Arrange
            var auction = TestData.CreateAuction();
            // Act
            var result = auction.HasReservePrice();

            // Assert
            Assert.True(result);
        }

        // Convention : Method_Scenario_ExpectedBehavior
        // Test for the HasReservePrice method when the reserve price is zero
        [Fact]
        public void HasReservePrice_WithNoReserve_ReturnsFalse()
        {
            // Arrange
            var auction = TestData.CreateAuction(x => x.ReservePrice = 0);

            // Act
            var result = auction.HasReservePrice();

            // Assert
            Assert.False(result);
        }
    }
}
