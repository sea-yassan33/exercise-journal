
import { Mastra } from '@mastra/core/mastra';
//import { createLogger } from "@mastra/core/logger";
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';


export const mastra = new Mastra({
  workflows: { },
  agents: {  },
  storage: new LibSQLStore({
    id: "mastra-db",
    url: "file:mastra.db",
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
});