import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";

export const auth = betterAuth({
  plugins: [
    genericOAuth({
      config: [
        {
          providerId: "duende",
          clientId: "nextApp",
          clientSecret: "NotASecret",
          discoveryUrl:
            "http://localhost:5001/.well-known/openid-configuration",
          scopes: ["openid", "profile", "auctionApp"],
          pkce: true,
        },
      ],
    }),
  ],
});
