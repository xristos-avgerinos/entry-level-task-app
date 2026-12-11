import {useRef, useState} from 'react';

function TaskForm({onAdd}) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const titleInput = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError('Title is required');
            return;
        }

        setSubmitting(true);
        setError('');
        try {
            await onAdd({title: title.trim(), description: description.trim()});
            setTitle('');
            setDescription('');
            titleInput.current.focus();
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h2 className="h5 card-title mb-3">New task</h2>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                        <label htmlFor="title" className="form-label">Title</label>
                        <input
                            id="title"
                            type="text"
                            ref={titleInput}
                            className={`form-control ${error ? 'is-invalid' : ''}`}
                            value={title}
                            maxLength={100}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Prepare for tomorrow's meeting"
                        />
                        {error && <div className="invalid-feedback">{error}</div>}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="description" className="form-label">Description</label>
                        <textarea
                            id="description"
                            rows={3}
                            className="form-control"
                            value={description}
                            maxLength={500}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Optional details"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                        {submitting ? 'Adding...' : 'Add task'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default TaskForm;
