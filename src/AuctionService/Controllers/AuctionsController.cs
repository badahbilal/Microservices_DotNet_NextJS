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
}
