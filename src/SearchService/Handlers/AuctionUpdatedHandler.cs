using Contracts;
using Mapster;
using Meilisearch;
using SearchService.Models;

namespace SearchService.Handlers
{
    public class AuctionUpdatedHandler
    {
        public async Task Handle(AuctionUpdated message, MeilisearchClient client)
        {
            // Map the event into an Item or update the document in Meilisearch
            var item = message.Adapt<Item>();

            // UpdateDocumentsAsync applies partial updates based on primary key ("id")
            await client.Index("items").UpdateDocumentsAsync([item]);
        }
    }
}
