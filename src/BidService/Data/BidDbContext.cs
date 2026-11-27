using System.Data;
using System.Data.Common;
using Npgsql;

namespace BiddingService.Data;

public class BidDbContext
{
    private readonly DbConnection _dbConnection;

    public BidDbContext(IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("BidDbConnection");
        _dbConnection = new NpgsqlConnection(connectionString);
    }

    public IDbConnection DbConnection => _dbConnection;
}