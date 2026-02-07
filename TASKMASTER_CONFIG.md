# 🛠️ Configuración de TaskMaster MCP para v0 y Cursor

Este documento contiene la configuración técnica y los prompts optimizados para gestionar tareas mediante el servidor MCP de **TaskMaster**, ideal para proyectos desarrollados con **v0**, **Astro** y **Tailwind CSS**.

---

## ⚙️ Archivo de Configuración (`mcp.json`)

Copia este JSON en la configuración de tu servidor MCP (en Cursor: `Settings` > `Features` > `MCP`).

```json
{
  "mcpServers": {
    "taskmaster-ai": {
      "command": "npx",
      "args": ["-y", "--package=task-master-ai", "task-master-ai"],
      "env": {
        "OPENAI_API_KEY": "sk-proj-TU_CLAVE_AQUI",
        "MODEL": "gpt-4o-mini",
        "MAX_TOKENS": 64000,
        "TEMPERATURE": 0.2,
        "DEFAULT_SUBTASKS": 5,
        "DEFAULT_PRIORITY": "medium"
      }
    }
  }
}