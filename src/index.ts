import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Create the MCP server
const server = new McpServer({
  name: "mcp-first-server",
  version: "1.0.0",
});

// Register one tool: "greet"
server.registerTool(
  "greet",
  {
    title: "Greet",
    description: "Greets a person by name",
    inputSchema: {
      name: z.string().describe("The name of the person to greet"),
    },
  },
  async ({ name }) => {
    // Log to stderr only — never stdout (stdout is reserved for MCP protocol messages)
    console.error(`[greet] Called with name: ${name}`);

    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! This is Duaa Omar Ibraheem Naji's MCP server. Welcome to MCP.`,
        },
      ],
    };
  }
);

// Register a second tool: "shout_name"
server.registerTool(
  "shout_name",
  {
    title: "Shout Name",
    description: "Shouts the server owner's name in uppercase",
    inputSchema: {},
  },
  async () => {
    console.error("[shout_name] Called");

    return {
      content: [
        {
          type: "text",
          text: "DUAA OMAR IBRAHEEM NAJI!!!",
        },
      ],
    };
  }
);

// Start the server over stdio
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP server running on stdio"); // stderr, not stdout
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});