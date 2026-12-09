
const db = require('../config/db');

// CREATE TASK
exports.createTask = (req, res) => {
    const {
        title,
        description,
        priority,
        deadline,
        estimated_hours
    } = req.body;

    const projectId = req.params.projectId;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Task title is required'
        });
    }

    db.query(
        'SELECT id FROM projects WHERE id = ? AND user_id = ?',
        [projectId, req.user.id],
        (err, projects) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Database error'
                });
            }

            if (projects.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            const sql = `
                INSERT INTO tasks
                (project_id, title, description, priority, deadline, estimated_hours)
                VALUES (?, ?, ?, ?, ?, ?)
            `;

            db.query(
                sql,
                [
                    projectId,
                    title.trim(),
                    description || null,
                    priority || 'medium',
                    deadline || null,
                    estimated_hours || 0
                ],
                (err, result) => {
                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: 'Failed to create task'
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: 'Task created successfully',
                        taskId: result.insertId
                    });
                }
            );
        }
    );
};


// GET PROJECT TASKS
exports.getTasks = (req, res) => {
    const projectId = req.params.projectId;

    const sql = `
        SELECT t.*
        FROM tasks t
        INNER JOIN projects p ON t.project_id = p.id
        WHERE t.project_id = ? AND p.user_id = ?
        ORDER BY t.created_at DESC
    `;

    db.query(sql, [projectId, req.user.id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Failed to fetch tasks'
            });
        }

        res.json({
            success: true,
            tasks: results
        });
    });
};


// UPDATE TASK STATUS
exports.updateTask = (req, res) => {
    const { status, priority } = req.body;
    const taskId = req.params.id;

    const allowedStatuses = ['todo', 'in_progress', 'completed'];
    const allowedPriorities = ['low', 'medium', 'high'];

    if (
        (status !== undefined && !allowedStatuses.includes(status)) ||
        (priority !== undefined && !allowedPriorities.includes(priority)) ||
        (status === undefined && priority === undefined)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid task update'
        });
    }

    db.query(
        `UPDATE tasks t
         INNER JOIN projects p ON t.project_id = p.id
         SET t.status = COALESCE(?, t.status),
             t.priority = COALESCE(?, t.priority)
         WHERE t.id = ? AND p.user_id = ?`,
        [status ?? null, priority ?? null, taskId, req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Failed to update task'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found or no changes made'
                });
            }

            res.json({
                success: true,
                message: 'Task updated successfully'
            });
        }
    );
};


// DELETE TASK
exports.deleteTask = (req, res) => {
    const taskId = req.params.id;

    db.query(
        `DELETE t FROM tasks t
         INNER JOIN projects p ON t.project_id = p.id
         WHERE t.id = ? AND p.user_id = ?`,
        [taskId, req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Failed to delete task'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Task not found'
                });
            }

            res.json({
                success: true,
                message: 'Task deleted successfully'
            });
        }
    );
};
