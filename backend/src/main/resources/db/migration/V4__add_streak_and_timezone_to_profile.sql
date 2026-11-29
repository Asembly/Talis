ALTER TABLE profile
    ADD COLUMN current_streak INT NOT NULL DEFAULT 0,
    ADD COLUMN longest_streak INT NOT NULL DEFAULT 0,
    ADD COLUMN timezone VARCHAR(50) DEFAULT 'Europe/Moscow',
    ADD COLUMN last_activity_day DATE;
