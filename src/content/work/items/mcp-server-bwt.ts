import type { WorkItem } from '../../types'

export default {
  group: 'software',
  order: 30,
  title: { it: 'Server MCP per Bing', en: 'MCP server for Bing' },
  text: {
    it: 'Collega gli assistenti AI a Bing Webmaster Tools. È open source.',
    en: 'Connects AI assistants to Bing Webmaster Tools. Open source.',
  },
  links: [
    {
      url: 'https://github.com/agalliani/mcp-server-bwt',
      label: { it: 'Il codice', en: 'The code' },
    },
  ],
} satisfies WorkItem
