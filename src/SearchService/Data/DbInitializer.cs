using Meilisearch;
using SearchService.Models;
using SearchService.Services;

namespace SearchService.Data;

public static class DbInitializer
{
    private const string IndexUid = "items";

    public static async Task ConfigureIndex(WebApplication app)
    {
        var client = app.Services.GetRequiredService<MeilisearchClient>();
        var index = client.Index(IndexUid);

        var settingsTask = await index.UpdateSettingsAsync(new Settings
        {
            SearchableAttributes = ["make", "model", "description"],
            FilterableAttributes = ["seller", "winner", "status", "auctionEnd"],
            SortableAttributes = ["auctionEnd", "currentHighBid", "createdAt", "updatedAt", "make", "model"]
        });
        await client.WaitForTaskAsync(settingsTask.TaskUid);
    }

    public static async Task FetchMissingAuctions(WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var auctionService = scope.ServiceProvider.GetRequiredService<AuctionServiceHttpClient>();
        var client = app.Services.GetRequiredService<MeilisearchClient>();
        var index = client.Index(IndexUid);

        var items = await auctionService.GetItemsForSearch();

        if (items.Count == 0)
        {
            Console.WriteLine("Search index is up to date with the auction service");
            return;
        }

        var addTask = await index.AddDocumentsAsync(items, primaryKey: "id");
        await client.WaitForTaskAsync(addTask.TaskUid);

        Console.WriteLine($"Search index populated with {items.Count} items");
    }
}
