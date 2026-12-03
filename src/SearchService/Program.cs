using Mapster;
using Meilisearch;
using SearchService.Data;
using SearchService.Endpoints;
using SearchService.Handlers;
using SearchService.Services;
using Wolverine;
using Wolverine.ErrorHandling;
using Wolverine.RabbitMQ;

TypeAdapterConfig.GlobalSettings.Scan(typeof(Program).Assembly);

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Host.UseWolverine(opts =>
{
    opts.OnException<TransientSearchException>()
        .RetryWithCooldown(
            TimeSpan.FromMilliseconds(500),
            TimeSpan.FromMilliseconds(500),
            TimeSpan.FromSeconds(1)
        )
        .Then.MoveToErrorQueue();

    opts.UseRabbitMq(rabbit =>
    {
        rabbit.HostName = builder.Configuration["RabbitMQ:Host"] ?? "localhost";
        rabbit.UserName = builder.Configuration["RabbitMQ:Username"] ?? "guest";
        rabbit.Password = builder.Configuration["RabbitMQ:Password"] ?? "guest";
    })
    .DeclareExchange("auction-created", ex => { ex.ExchangeType = ExchangeType.Fanout; })
        .BindExchange("auction-created").ToQueue("search-auction-created")
    .DeclareExchange("auction-updated", ex => { ex.ExchangeType = ExchangeType.Fanout; })
        .BindExchange("auction-updated").ToQueue("search-auction-updated")
    .DeclareExchange("auction-deleted", ex => { ex.ExchangeType = ExchangeType.Fanout; })
        .BindExchange("auction-deleted").ToQueue("search-auction-deleted")
    .DeclareExchange("auction-finished", ex => { ex.ExchangeType = ExchangeType.Fanout; })
        .BindExchange("auction-finished").ToQueue("search-auction-finished")
    .DeclareExchange("bid-placed", ex => { ex.ExchangeType = ExchangeType.Fanout; })
        .BindExchange("bid-placed").ToQueue("search-bid-placed")
    .AutoProvision();

    // Listen to queue
    opts.ListenToRabbitQueue("search-auction-created");
    opts.ListenToRabbitQueue("search-auction-updated");
    opts.ListenToRabbitQueue("search-auction-deleted");
    opts.ListenToRabbitQueue("search-auction-finished");
    opts.ListenToRabbitQueue("search-bid-placed");
});

// Register MeilisearchClient as a singleton
builder.Services.AddSingleton(sp =>
{
    var config = sp.GetRequiredService<IConfiguration>();
    return new MeilisearchClient(
        config["Meilisearch:Url"],
        config["Meilisearch:ApiKey"]
    );
});

builder.Services.AddHttpClient<AuctionServiceHttpClient>()
    .AddStandardResilienceHandler(options =>
    {
        options.TotalRequestTimeout.Timeout = TimeSpan.FromMinutes(3);
        options.Retry.MaxRetryAttempts = 5;
        options.Retry.Delay = TimeSpan.FromSeconds(10);
        options.Retry.OnRetry = args =>
        {
            Console.WriteLine($"AuctionService unavailable. Retry {args.AttemptNumber + 1}/5");
            return ValueTask.CompletedTask;
        };
    });

var app = builder.Build();

// Configure the HTTP request pipeline.

app.MapGet("api/search", SearchEndpoints.GetSearchResults);
app.MapGet("api/search/{id}", SearchEndpoints.GetAuctionById);

try
{
    await DbInitializer.ConfigureIndex(app);
}
catch (Exception ex)
{
    Console.WriteLine($"Failed to configure index: {ex.Message}");
}

_ = Task.Run(async () =>
{
    try
    {
        await DbInitializer.FetchMissingAuctions(app);
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Failed to seed search: {ex.Message}");
    }
});

app.Run();
