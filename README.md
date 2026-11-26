# n8n-nodes-clearcaption

n8n community node for **YouTube transcripts and subtitles**: videos, channels and playlists → plain text, SRT, VTT or timed segments, optionally translated with timestamps kept. Requests run on Apify, so it works from self-hosted n8n on any cloud server (no YouTube IP blocks).

**Free:** ~1,000 videos/month with a free Apify account ($5 monthly credit, no credit card). After that $0.005 per video with captions; videos without captions are $0.

## Install
n8n → Settings → Community Nodes → Install → `n8n-nodes-clearcaption`

## Credentials
Create a free Apify account at https://console.apify.com/sign-up, copy the API token from Settings → API & Integrations, add it as **ClearCaption (Apify API token)**.

## Node
**ClearCaption → Get Transcripts**
- **Videos**: video / channel / playlist URLs or IDs, comma separated
- **Translate To**: optional language code (`de`, `es`, `uk`…)
- **Output Formats**: text, SRT, VTT, segments
- One output item per video (title, channel, language, transcript, srt/vtt, translation). Usable as a tool by the n8n AI Agent.

Also: [JS/TS client](https://github.com/Andrii2203/clearcaption-js) · [Python client](https://github.com/Andrii2203/clearcaption-youtube-transcript) · [Apify Store / MCP](https://apify.com/clearcaption/youtube-transcript-translate)

MIT license.
