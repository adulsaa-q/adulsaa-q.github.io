import type { Project } from "@/types/project";

/** Public or private-safe additions from the 2026-12-01 inventory. */
export const addedProjects: Project[] = [
  {
    slug: "schema-compass",
    name: "Schema Compass",
    displayTitle: "แผนที่สกีมาแบบย่อ ที่ช่วยให้ AI หาเส้น join และตรวจ SQL ได้",
    kind: "MCP server",
    status: "EXPERIMENTAL",
    summary:
      "An open-source MCP server that gives coding agents a compact map of a relational schema, computes join paths, and validates SQL through an AST-based read-only guard.",
    context:
      "A large schema does not fit comfortably in a model context, and sending raw DDL with every question is slow. Agents can also guess join keys incorrectly when foreign keys are missing.",
    problem:
      "An agent needs just enough schema to answer a question, a reliable join path, and a deterministic check that a query is read-only — without connecting to a production database.",
    impact:
      "Agents can search a catalog, request compact table contracts, receive join SQL from a Steiner-tree path, and have SQL rejected when it is not read-only. Offline JSON mode keeps the work on metadata only.",
    constraints: [
      "Public beta (v0.1). Current schema sources are SQLite and offline JSON exports; SQL Server and PostgreSQL metadata adapters exist but are not wired into the CLI yet.",
      "execute_safe_query validates and rewrites SQL; it does not run the query against a database.",
    ],
    input: [
      "SQLite databases or offline JSON schema exports",
      "Table and column searches from an MCP client",
      "SQL text to validate",
    ],
    system: [
      "Build a compact catalog and return contracts for only the tables requested.",
      "Model relationships as a graph and compute join paths.",
      "Parse SQL with sqlglot and reject DDL, DML, and disallowed functions.",
    ],
    decisions: [
      {
        title: "Send minimal effective context, not whole DDL",
        why: "A searched catalog plus compact contracts is cheaper and clearer than dumping a large schema into every prompt.",
      },
      {
        title: "Keep a metadata-only offline mode",
        why: "Table names, types, and keys can be exported once so an agent never needs a live production connection.",
      },
      {
        title: "Validate SQL through an AST, not regular expressions",
        why: "A parser can enforce a read-only allowlist more reliably than string filters.",
      },
    ],
    implementation: [
      "Python 3.12 MCP server with catalog search, join-path graph, and sqlglot safety checks.",
      "Committed tests cover safety, Steiner paths, search, dialects, and adversarial SQL cases.",
    ],
    stack: ["Python", "MCP", "sqlglot", "SQLite"],
    evidence: [
      {
        class: "VERIFIED_CODE",
        label: "MCP server entry and tool surface",
        sourcePath: "src/schema_compass/server.py",
        sourceUrl: "https://github.com/adulsaa-q/schema-compass/blob/main/src/schema_compass/server.py",
      },
      {
        class: "VERIFIED_CODE",
        label: "AST read-only SQL guard",
        sourcePath: "src/schema_compass/safety/ast_guard.py",
        sourceUrl: "https://github.com/adulsaa-q/schema-compass/blob/main/src/schema_compass/safety/ast_guard.py",
      },
      {
        class: "VERIFIED_CODE",
        label: "Steiner-tree join path solver",
        sourcePath: "src/schema_compass/graph/steiner_solver.py",
        sourceUrl: "https://github.com/adulsaa-q/schema-compass/blob/main/src/schema_compass/graph/steiner_solver.py",
      },
      {
        class: "VERIFIED_TEST",
        label: "Committed SQL safety tests",
        sourcePath: "tests/test_safety.py",
        sourceUrl: "https://github.com/adulsaa-q/schema-compass/blob/main/tests/test_safety.py",
      },
      {
        class: "README_REPORTED",
        label: "Scope, offline mode, and current limits",
        sourcePath: "README.md",
        sourceUrl: "https://github.com/adulsaa-q/schema-compass/blob/main/README.md",
      },
    ],
    limitations: [
      "This is a public beta. PostgreSQL and SQL Server live adapters are not yet available at the CLI.",
      "The safety gateway validates SQL; it does not execute queries or replace a database permission model.",
      "Benchmark figures in the source README describe one test setup and are not a general performance claim.",
    ],
    artifacts: [
      {
        type: "SOURCE_REGISTER",
        alt: "Public Schema Compass repository: an MCP server for compact schema maps, join paths, and read-only SQL validation.",
        caption: "Source is public on GitHub. The case describes the committed tools and their stated limits, not a production deployment.",
        reconstructed: false,
      },
    ],
    services: ["Database architecture", "Schema audit", "Engineering workflow design"],
    repository: "https://github.com/adulsaa-q/schema-compass",
  },
];
