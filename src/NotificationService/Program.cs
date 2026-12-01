using NotificationService.Hubs;
using Wolverine;
using Wolverine.RabbitMQ;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSignalR();

builder.Host.UseWolverine(opts =>
{
    opts.UseRabbitMq(rabbit =>
    {
        rabbit.HostName = builder.Configuration["RabbitMq:Host"] ?? "localhost";
        rabbit.UserName = builder.Configuration["RabbitMq:Username"] ?? "guest";
        rabbit.Password = builder.Configuration["RabbitMq:Password"] ?? "guest";
    }).AutoProvision();
});

var app = builder.Build();

app.MapHub<NotificationHub>("/notifications");

app.Run();
