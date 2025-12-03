# Task Manager App (ASP.NET Core MVC + Knockout.js + jQuery UI)

## Overview

This is a simple Task Manager web app built in ASP.NET Core MVC with Knockout.js for data binding and jQuery/jQuery UI for dialogs and sortable drag/drop. You can:
- View, add, edit, and delete tasks
- Drag-and-drop reorder tasks
- Save task state to a simple in-memory repository (no database)

## How to Run

1. Build and run the project using Visual Studio or:
   
    dotnet build
    dotnet run
    2. Browse to `https://localhost:7110/Tasks/Index` (port shown in console or launchSettings.json)
3. You should see seeded tasks and can:
    - Add/Edit via jQuery UI Dialog
    - Drag-and-drop to reorder
    - Check/uncheck “Done”
    - Delete tasks
    - Save changes and reload the page to see persisted data (for the app lifetime)

## Main Code Locations

- **Controller (view):** `Controllers/TasksController.cs`
- **API Controller:** `Controllers/Api/TasksController.cs`
- **Models:** `Models/TaskModel.cs`, `Models/TaskRepository.cs`
- **View:** `Views/Tasks/Index.cshtml`
- **Frontend JS:** `wwwroot/js/taskManager.js`

## Design Decisions

- Used static in-memory repository for rapid prototyping; can be replaced with persistent storage (file/DB).
- All logic for tasks (add/edit/delete/reorder/save) is in the Knockout viewmodel (`taskManager.js`) for clarity.
- Used jQuery UI Dialog for both add and edit for better UX.
- Drag-and-drop with jQuery UI Sortable, integrated with Knockout for live order update.
- Data is persisted for the lifetime of the app but not across app restarts.

## Improvements with More Time

- Persistent database (EF Core, SQLite, etc)
- Unit tests and client-side validation
- API error handling and notification UX
- User authentication
- Richer styling and mobile responsiveness

## Conclusion

Feel free to ask if you have any questions or need a zipped copy!