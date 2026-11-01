using AuctionService.Data;
using AuctionService.DTOs;
using AuctionService.Entities;
using Mapster;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AuctionService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuctionsController(AuctionDbContext context) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<AuctionDto>>> GetAuctions()
    {
        return await context.Auctions
            .OrderBy(x => x.Item.Make)
            .ThenBy(x => x.Item.Model)
            .ProjectToType<AuctionDto>()
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<AuctionDto>> GetAuctionById(string id)
    {
        var auction = await context.Auctions
            .Where(x => x.Id == id)
            .ProjectToType<AuctionDto>()
            .FirstOrDefaultAsync();

        if (auction == null) return NotFound();

        return auction;
    }

    [HttpPost]
    public async Task<ActionResult<AuctionDto>> CreateAuction(CreateAuctionDto createAuctionDto)
    {
        var auction = createAuctionDto.Adapt<Auction>();

        // TODO: add current user as seller
        auction.Seller = "todo: seller";

        context.Auctions.Add(auction);

        await context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetAuctionById),
            new { id = auction.Id },
            auction.Adapt<AuctionDto>()
        );
    }

    [HttpPut("{id}")]
    public async Task<ActionResult> UpdateAuction(string id, UpdateAuctionDto updateAuctionDto)
    {
        var auction = await context.Auctions
            .Include(x => x.Item)
            .FirstOrDefaultAsync(x => x.Id == id);

        if (auction == null) return NotFound();

        if (updateAuctionDto.Make == "Foo")
        {
            throw new Exception("Bar");
        }

        if (auction.CurrentHighBid > 0)
        {
            return BadRequest("Cannot update an auction that has bids");
        }

        // TODO: check seller == user

        updateAuctionDto.Adapt(auction.Item);

        await context.SaveChangesAsync();

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAuction(string id)
    {
        var auction = await context.Auctions.FindAsync(id);

        if (auction == null) return NotFound();

        if (auction.CurrentHighBid > 0) return BadRequest("Cannot delete auction that has bids");

        // TODO: check seller == user.Identity.Name

        context.Auctions.Remove(auction);

        await context.SaveChangesAsync();

        return NoContent();
    }
}
