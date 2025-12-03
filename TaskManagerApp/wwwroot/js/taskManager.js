function Task(id, title, isDone, order) {
    this.Id = ko.observable(id);
    this.Title = ko.observable(title);
    this.IsDone = ko.observable(isDone);
    this.Order = ko.observable(order);
}

function TaskManagerViewModel() {
    var self = this;

    self.tasks = ko.observableArray([]);
    self.dialogTaskTitle = ko.observable("");
    self.currentEditTask = null;

    self.loadTasks = function() {
        $.getJSON("/api/tasks", function(data) {
            var mapped = data.map(function(t) {
                return new Task(t.id, t.title, t.isDone, t.order);
            });
            self.tasks(mapped);
        });
    };

    self.addTask = function() {
        self.dialogTaskTitle("");
        self.currentEditTask = null;
        $("#task-dialog").dialog({
            modal: true,
            title: "Add Task",
            buttons: {
                "Save": function() {
                    var nextOrder = self.tasks().length > 0
                        ? Math.max.apply(null, self.tasks().map(function(t) { return t.Order(); })) + 1
                        : 1;
                    self.tasks.push(new Task(0, self.dialogTaskTitle(), false, nextOrder));
                    $(this).dialog("close");
                },
                "Cancel": function() { $(this).dialog("close"); }
            }
        });
    };

    self.editTask = function(task) {
        self.dialogTaskTitle(task.Title());
        self.currentEditTask = task;
        $("#task-dialog").dialog({
            modal: true,
            title: "Edit Task",
            buttons: {
                "Save": function() {
                    if (self.currentEditTask)
                        self.currentEditTask.Title(self.dialogTaskTitle());
                    $(this).dialog("close");
                },
                "Cancel": function() { $(this).dialog("close"); }
            }
        });
    };

    self.deleteTask = function(task) {
        self.tasks.remove(task);
    };

    self.saveTasks = function() {
        // Update Order to current dom order
        $("#tasks-table tbody tr").each(function(idx) {
            var koTask = ko.dataFor(this);
            koTask.Order(idx + 1);
        });
        // Prepare data to serialize
        var plain = self.tasks().map(function(t) {
            return {
                id: t.Id(),
                title: t.Title(),
                isDone: t.IsDone(),
                order: t.Order()
            };
        });
        $.ajax({
            type: "POST",
            url: "/api/tasks",
            data: JSON.stringify(plain),
            contentType: "application/json",
            success: function() { alert("Tasks saved!"); }
        });
    };

    // Hook up sortable
    self.makeSortable = function() {
        $("#tasks-table tbody").sortable({
            helper: function(e, ui) {
                ui.children().each(function() {
                    $(this).width($(this).width());
                });
                return ui;
            },
            update: function(event, ui) {
                // The order will get set during save, but you may want to update here too if needed
            }
        });
    };
}

$(function() {
    var vm = new TaskManagerViewModel();
    ko.applyBindings(vm);
    vm.loadTasks();
    vm.makeSortable();

    $("#add-task-btn").on("click", vm.addTask);
    $("#save-tasks-btn").on("click", vm.saveTasks);
});