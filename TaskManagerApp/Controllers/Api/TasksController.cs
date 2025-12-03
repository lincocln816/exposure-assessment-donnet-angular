using Microsoft.AspNetCore.Mvc;
using System.Collections.Generic;
using TaskManagerApp.Models;

namespace TaskManagerApp.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class TasksController : ControllerBase
    {
        [HttpGet]
        public ActionResult<List<TaskModel>> Get()
        {
            return TaskRepository.GetTasks();
        }

        [HttpPost]
        public IActionResult Save([FromBody] List<TaskModel> tasks)
        {
            TaskRepository.SaveTasks(tasks);
            return Ok();
        }
    }
}