using System;

namespace TaskManagerApp.Models
{
    public class TaskModel
    {
        public int Id { get; set; } // Or Guid, but int for simplicity
        public string Title { get; set; }
        public bool IsDone { get; set; }
        public int Order { get; set; }
    }
}