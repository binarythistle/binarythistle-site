---
title: Build a minimal API in .NET in 15 minutes
description: Stand up a small Platforms API with .NET minimal APIs and SQLite, and look at the routes it exposes.
date: 2026-11-02
tags: [dotnet, apis, tutorial]
---

Minimal APIs let you stand up an HTTP endpoint with almost no ceremony. In this post we'll create a small `Platforms` API, back it with SQLite and look at the routes it exposes.

:::info
You'll need the .NET 10 SDK installed. Run `dotnet --version` to check.
:::

## Setup

Create the project and add the EF Core SQLite provider:

```bash
dotnet new web -n PlatformApi
cd PlatformApi
dotnet add package Microsoft.EntityFrameworkCore.Sqlite
```

## Endpoints

Replace everything in `Program.cs` with the following:

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDbContext>(opt =>
    opt.UseSqlite("Data Source=platforms.db"));

var app = builder.Build();

// Read all platforms
app.MapGet("/api/platforms", async (AppDbContext db) =>
    await db.Platforms.ToListAsync());

app.MapPost("/api/platforms", async (AppDbContext db, Platform p) =>
{
    db.Platforms.Add(p);
    await db.SaveChangesAsync();
    return Results.Created($"/api/platforms/{p.Id}", p);
});

app.Run();
```

:::tip
Add `.WithOpenApi()` to each route and you get Swagger docs for free.
:::

![Diagram: a client calls PlatformApi over HTTP, which reads and writes platforms.db through EF Core](./diagram.svg)

*fig. 1: how a request flows through the API*

### Route reference

| Verb     | Route                 | Returns                             |
| -------- | --------------------- | ----------------------------------- |
| `GET`    | `/api/platforms`      | 200 OK, list of platforms           |
| `GET`    | `/api/platforms/{id}` | 200 OK or 404 Not Found             |
| `POST`   | `/api/platforms`      | 201 Created, with a Location header |
| `DELETE` | `/api/platforms/{id}` | 204 No Content                      |

:::warning
These endpoints have no authentication. Don't deploy them anywhere public as-is.
:::

## What's next

- Add validation with endpoint filters
- Secure the routes with JWT bearer tokens
- Deploy to Azure Container Apps

> The full walkthrough is in chapter 4 of [The API Book](https://apibook.net).
