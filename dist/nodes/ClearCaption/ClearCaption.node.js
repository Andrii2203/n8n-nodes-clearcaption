"use strict";
// ClearCaption n8n node: YouTube transcripts, SRT/VTT subtitles and timestamped translation (runs on Apify, works from any server).
const ACTOR_URL = "/acts/clearcaption~youtube-transcript-translate/run-sync-get-dataset-items";
class ClearCaption {
  constructor() {
    this.description = {
      displayName: "ClearCaption",
      name: "clearCaption",
      icon: "file:clearcaption.png",
      group: ["transform"],
      version: 1,
      subtitle: "YouTube transcripts",
      description: "Get YouTube transcripts and subtitles (text, SRT, VTT) for videos, channels and playlists, optionally translated",
      defaults: { name: "ClearCaption" },
      inputs: ["main"],
      outputs: ["main"],
      usableAsTool: true,
      credentials: [{ name: "clearCaptionApi", required: true }],
      requestDefaults: { baseURL: "https://api.apify.com/v2", headers: { "Content-Type": "application/json", Accept: "application/json" } },
      properties: [
        {
          displayName: "Operation", name: "operation", type: "options", noDataExpression: true, default: "get",
          options: [{
            name: "Get Transcripts", value: "get", action: "Get YouTube transcripts",
            routing: { request: { method: "POST", url: ACTOR_URL, timeout: 300000 } },
          }],
        },
        {
          displayName: "Videos", name: "videos", type: "string", default: "", required: true,
          placeholder: "https://www.youtube.com/watch?v=dQw4w9WgXcQ, https://www.youtube.com/@channel",
          description: "Video, channel or playlist URLs or video IDs, separated by commas",
          routing: { send: { type: "body", property: "videos", value: '={{ $value.split(",").map(s => s.trim()).filter(Boolean) }}' } },
        },
        {
          displayName: "Translate To", name: "targetLanguage", type: "string", default: "", placeholder: "de",
          description: "Optional language code (en, de, es, uk…). Timestamps are kept. Empty = original language.",
          routing: { send: { type: "body", property: "targetLanguage", value: "={{ $value || undefined }}" } },
        },
        {
          displayName: "Output Formats", name: "outputFormats", type: "multiOptions", default: ["text"],
          options: [
            { name: "Plain Text", value: "text" }, { name: "SRT", value: "srt" }, { name: "VTT", value: "vtt" },
            { name: "Segments (text, start, duration)", value: "segments" },
          ],
          routing: { send: { type: "body", property: "outputFormats" } },
        },
        {
          displayName: "Max Videos per Channel / Playlist", name: "maxVideosPerSource", type: "number", default: 50,
          routing: { send: { type: "body", property: "maxVideosPerSource" } },
        },
      ],
    };
  }
}
exports.ClearCaption = ClearCaption;
