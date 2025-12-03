using System.Collections.Generic;
using System.Linq;

namespace TaskManagerApp.Models
{
    public class TaskRepository
    {
        private static readonly object LockObj = new object();
        private static List<TaskModel> _tasks = null;

        public static List<TaskModel> GetTasks()
        {
            lock (LockObj)
            {
                if (_tasks == null)
                {
                    _tasks = new List<TaskModel>
                    {
                        new TaskModel { Id = 1, Title = "Buy groceries", IsDone = false, Order = 1 },
                        new TaskModel { Id = 2, Title = "Finish code exercise", IsDone = false, Order = 2 },
                        new TaskModel { Id = 3, Title = "Read a book", IsDone = true, Order = 3 },
                    };
                }
                // Return a copy so viewmodel doesn't accidentally mutate it
                return _tasks.OrderBy(t => t.Order).Select(t => new TaskModel
                {
                    Id = t.Id, Title = t.Title, IsDone = t.IsDone, Order = t.Order
                }).ToList();
            }
        }

        public static void SaveTasks(List<TaskModel> tasks)
        {
            lock (LockObj)
            {
                // Save replacement list with new IDs if needed
                int nextId = _tasks?.Select(t => t.Id).DefaultIfEmpty(0).Max() ?? 0;
                foreach (var t in tasks)
                    if (t.Id == 0) t.Id = ++nextId;
                _tasks = tasks.OrderBy(t => t.Order).ToList();
            }
        }
    }
}