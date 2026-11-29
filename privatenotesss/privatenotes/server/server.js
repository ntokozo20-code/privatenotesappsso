import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect to Supabase Database
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Connect to Supabase Authentication
const supabaseAuth = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_PUBLISHABLE_KEY
);

// Home route
app.get("/", (req, res) => {
  res.send("Jotted backend is running!");
});

// Register a new user
app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check required fields
    if (
      typeof fullName !== "string" ||
      !fullName.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Check password length
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // Register user with Supabase
    const { data, error } = await supabaseAuth.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });

    if (error) {
      return res.status(400).json({
        message: "Registration failed",
        error: error.message,
      });
    }

    res.status(201).json({
      message: "Registration successful!",
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Login an existing user
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    // Login with Supabase
    const { data, error } = await supabaseAuth.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      return res.status(401).json({
        message: "Login failed",
        error: error.message,
      });
    }

    res.status(200).json({
      message: "Login successful!",
      user: data.user,
      session: data.session,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Authenticate users
const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const token = authHeader.split(" ")[1];

    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
      return res.status(401).json({
        message: "Invalid or expired token",
      });
    }

    req.user = data.user;

    next();
  } catch (error) {
    res.status(500).json({
      message: "Authentication failed",
      error: error.message,
    });
  }
};

// Create a new note
app.post("/api/notes", authenticateUser, async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof content !== "string" ||
      !content.trim()
    ) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          user_id: req.user.id,
          title: title.trim(),
          content: content.trim(),
          category: category || "General",
        },
      ])
      .select()
      .single();

    if (error) {
      return res.status(500).json({
        message: "Failed to create note",
        error: error.message,
      });
    }

    res.status(201).json({
      message: "Note created successfully!",
      note: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Get all notes for the logged-in user
app.get("/api/notes", authenticateUser, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("user_id", req.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      return res.status(500).json({
        message: "Failed to fetch notes",
        error: error.message,
      });
    }

    res.status(200).json({
      message: "Notes retrieved successfully!",
      notes: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Update an existing note
app.put("/api/notes/:id", authenticateUser, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category } = req.body;

    if (
      (title !== undefined &&
        (typeof title !== "string" || !title.trim())) ||
      (content !== undefined &&
        (typeof content !== "string" || !content.trim())) ||
      (category !== undefined && typeof category !== "string")
    ) {
      return res.status(400).json({
        message: "Invalid note information",
      });
    }

    const updates = {};

    if (title !== undefined) updates.title = title.trim();
    if (content !== undefined) updates.content = content.trim();
    if (category !== undefined) updates.category = category;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No changes provided",
      });
    }

    updates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from("notes")
      .update(updates)
      .eq("id", id)
      .eq("user_id", req.user.id)
      .select()
      .maybeSingle();

    if (error) {
      return res.status(500).json({
        message: "Failed to update note",
        error: error.message,
      });
    }

    if (!data) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "Note updated successfully!",
      note: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
});

// Test Supabase connection
app.get("/test-db", async (req, res) => {
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .limit(5);

  if (error) {
    return res.status(500).json({
      message: "Supabase connection failed!",
      error: error.message,
    });
  }

  res.json({
    message: "Supabase connected successfully!",
    data: data,
  });
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Test Supabase connection at http://localhost:${PORT}/test-db`);
});