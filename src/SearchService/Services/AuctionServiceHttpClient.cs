using System.Net.Http.Json;
using Meilisearch;
using SearchService.Models;

namespace SearchService.Services;

public class AuctionServiceHttpClient(
    HttpClient httpClient,
    IConfiguration config,
    MeilisearchClient searchClient)
{
    public async Task<List<Item>> GetItemsForSearch()
    {
        var search = await searchClient.Index("items").SearchAsync<Item>(
            string.Empty,
            new SearchQuery
            {
                Sort = ["updatedAt:desc"],
                Limit = 1
            });

        var lastUpdated = search.Hits.FirstOrDefault()?.UpdatedAt;
        var dateParam = lastUpdated.HasValue ? lastUpdated.Value.ToString("O") : string.Empty;

        var url = $"{config["AuctionServiceUrl"]}/api/auctions?date={Uri.EscapeDataString(dateParam)}";

        var items = await httpClient.GetFromJsonAsync<List<Item>>(url);

        return items ?? [];
    }
}

