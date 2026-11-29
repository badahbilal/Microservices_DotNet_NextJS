using BiddingService.Data;
using BiddingService.EndPoints;
using Contracts;
using Mapster;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Wolverine;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddSingleton<BidDbContext>();
builder.Services.AddScoped<IBidRepository, BidRepository>();
TypeAdapterConfig.GlobalSettings.Scan(typeof(Program).Assembly);

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = builder.Configuration["IdentityServiceUrl"];
        options.RequireHttpsMetadata = false;
        options.TokenValidationParameters.ValidateAudience = false;
        options.TokenValidationParameters.NameClaimType = "username";
    });

builder.Services.AddAuthorization();

builder.Host.UseWolverine(opts =>
{
    opts.UseRabbitMq(rabbit =>
    {
        rabbit.HostName = builder.Configuration["RabbitMq:Host"] ?? "localhost";
        rabbit.UserName = builder.Configuration["RabbitMq:Username"] ?? "guest";
        rabbit.Password = builder.Configuration["RabbitMq:Password"] ?? "guest";
    })
    .DeclareExchange("auction-created", ex =>
    {
        ex.ExchangeType = ExchangeType.Fanout;
    })
    .DeclareExchange("bid-placed", ex =>
    {
        ex.ExchangeType = ExchangeType.Fanout;
    })
    .BindExchange("auction-created").ToQueue("bid-auction-created")
    .AutoProvision();

    opts.ListenToRabbitQueue("bid-auction-created");

    opts.PublishMessage<BidPlaced>().ToRabbitExchange("bid-placed");
});

var app = builder.Build();

// Configure the HTTP request pipeline.

app.UseAuthentication();
app.UseAuthorization();

app.MapBidEndPoints();

try
{
    DbInitializer.InitDb(app);
}
catch (Exception e)
{
    Console.WriteLine($"Error initializing BidDb: {e.Message}");
}

app.Run();
