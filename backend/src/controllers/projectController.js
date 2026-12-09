
const db = require('../config/db');

// CREATE PROJECT
exports.createProject = (req, res) => {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Project title is required'
        });
    }

    const sql = `
        INSERT INTO projects (user_id, title, description)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [req.user.id, title.trim(), description || null],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Failed to create project'
                });
            }

            res.status(201).json({
                success: true,
                message: 'Project created successfully',
                projectId: result.insertId
            });
        }
    );
};


// GET ALL USER PROJECTS
exports.getProjects = (req, res) => {
    const sql = `
        SELECT 
            p.*,
            COUNT(t.id) AS total_tasks,
            SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) AS completed_tasks
        FROM projects p
        LEFT JOIN tasks t ON p.id = t.project_id
        WHERE p.user_id = ?
        GROUP BY p.id
        ORDER BY p.created_at DESC
    `;

    db.query(sql, [req.user.id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: 'Failed to fetch projects'
            });
        }

        res.json({
            success: true,
            projects: results
        });
    });
};


// DELETE PROJECT
exports.deleteProject = (req, res) => {
    const projectId = req.params.id;

    db.query(
        'DELETE FROM projects WHERE id = ? AND user_id = ?',
        [projectId, req.user.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: 'Failed to delete project'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Project not found'
                });
            }

            res.json({
                success: true,
                message: 'Project deleted successfully'
            });
        }
    );
};
