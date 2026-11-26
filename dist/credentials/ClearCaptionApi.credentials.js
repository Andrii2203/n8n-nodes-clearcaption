"use strict";
// Apify API token for the ClearCaption node. Free account: https://console.apify.com/sign-up
class ClearCaptionApi {
  constructor() {
    this.name = "clearCaptionApi";
    this.displayName = "ClearCaption (Apify API token)";
    this.documentationUrl = "https://docs.apify.com/platform/integrations/api#api-token";
    this.properties = [
      { displayName: "Apify API Token", name: "token", type: "string", typeOptions: { password: true }, default: "" },
    ];
    this.authenticate = { type: "generic", properties: { headers: { Authorization: "=Bearer {{$credentials.token}}" } } };
    this.test = { request: { baseURL: "https://api.apify.com/v2", url: "/users/me" } };
  }
}
exports.ClearCaptionApi = ClearCaptionApi;
