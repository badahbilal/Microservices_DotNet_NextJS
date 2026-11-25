namespace IdentityService.Pages.Account.Logout;

public static class LogoutOptions
{
    public static bool ShowLogoutPrompt { get; set; } = false;
    public static bool AutomaticRedirectAfterSignOut { get; set; } = true;
}
