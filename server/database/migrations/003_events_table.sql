CREATE TABLE 
    events (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        price NUMERIC(10,2) NOT NULL CHECK (price >= 0),
        location TEXT,
        images TEXT[],
        max_participants INTEGER NOT NULL CHECK (max_participants > 0),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        start_date TIMESTAMP NOT NULL,
        end_date TIMESTAMP NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),    
        CHECK (end_date > start_date)
    )