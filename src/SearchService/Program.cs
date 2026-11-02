using Meilisearch;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Register MeilisearchClient as a singleton
builder.Services.AddSingleton(sp =>
{
    var config = sp.GetRequiredService<IConfiguration>();
    return new MeilisearchClient(
        config["Meilisearch:Url"],
        config["Meilisearch:ApiKey"]
    );
});

var app = builder.Build();

// Configure the HTTP request pipeline.

app.Run();
