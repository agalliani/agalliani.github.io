import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 30,
  title: { it: 'Server MCP per Bing', en: 'MCP server for Bing' },
  text: {
    it: 'Serve a collegare gli assistenti AI a Bing Webmaster Tools, ed è open source.',
    en: 'It connects AI assistants to Bing Webmaster Tools, and it’s open source.',
  },
  links: [
    {
      url: 'https://github.com/agalliani/mcp-server-bwt',
      label: { it: 'Il codice', en: 'The code' },
    },
  ],
} satisfies WorkItem
