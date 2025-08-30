const express = require("express");
require("dotenv").config();
const mongoose = require("mongoose");
const cors = require("cors");
const cron = require('node-cron');
const moment = require("moment-timezone");
// const jwt = require('jsonwebtoken');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(
    `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.oroy6.mongodb.net/abadanDB?retryWrites=true&w=majority&appName=Cluster0`,
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ DB error:", err));

// -----------------------------
// User Schema and Model
// -----------------------------
const mealPrefSchema = {
  status: {
    type: String,
    enum: ["on", "off"],
    default: "off",
  },
  guests: {
    type: Number,
    default: null, // Optional guest field
  },
};

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  fingerprint: String,
  roomNumber: String,
  balance: { type: Number, default: 0 },
  createdAt: {
    type: Date,
    default: () => moment().tz("Asia/Dhaka").toDate(),
  },
  mealPreference: {
    breakfast: mealPrefSchema,
    lunch: mealPrefSchema,
    dinner: mealPrefSchema,
  },
});

const User = mongoose.model("User", userSchema);


// -----------------------------
// Meal Schema and Model (Time Series Style)
// -----------------------------
const mealStatusSchema = {
  status: {
    type: String,
    enum: ["pending", "confirmed", "skipped"],
    default: "skipped",
  },
  value: { type: Number, default: 0 },
  guests: { type: Number, default: null }, // Optional guest count
};

const mealSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, required: true },
  dateKey: { type: String, required: true },
  meals: {
    breakfast: mealStatusSchema,
    lunch: mealStatusSchema,
    dinner: mealStatusSchema,
  },
});

mealSchema.index({ userId: 1, dateKey: 1 }, { unique: true });

const Meal = mongoose.model("Meal", mealSchema);

// -----------------------------
// payment Schema and Model
// -----------------------------

const paymentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  date: { type: Date, required: true },
  dateKey: { type: String, required: true },
  payment: {
    amount: { type: Number, required: true },
    paymentMethod: { type: String },
  },
});

const Payment = mongoose.model("Payment", paymentSchema);

// -----------------------------
// Auth - Signup
// -----------------------------
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password, roomNumber } = req.body;

    if (!name || !email || !password || !roomNumber) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered." });
    }

    const newUser = new User({
      name,
      email,
      password,
      roomNumber
    });

    await newUser.save();

    res.status(201).json({
      message: "User created successfully.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        roomNumber: newUser.roomNumber
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error." });
  }
});

// -----------------------------
// Auth - Login
// -----------------------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ msg: "Invalid credentials" });
  const isMatch = (await password) === user.password;
  // const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

  // const token = jwt.sign({ userId: user._id }, 'secret', { expiresIn: '1d' });
  res.json({ user });
  // res.json({ token, user });
});


// -----------------------------
// get all users
// -----------------------------

app.get("/users", async (req, res) => {
  console.log(User);
  const users = await User.find();
  res.json(users);
});

app.post("/addmeal", async (req, res) => {
  console.log(req.body);
  const query = { dateKey: req.body };
  const timer = await Meal.find(query);
  console.log(timer);
  res.json(timer);
});

// -----------------------------
// get all users
// -----------------------------

app.post("/user/balance", async (req, res) => {
const userId = req.body.userId
console.log(userId)
const user = await User.findById(userId);
console.log(user.balance)
res.json(user.balance)

});


const costMap = {
  breakfast: 25,
  lunch: 50,
  dinner: 35,
};

const createTodayMealPlan = async () => {
  const users = await User.find();

  const bdToday = moment().tz("Asia/Dhaka").startOf("day");
  const today = bdToday.toDate();
  const todayKey = bdToday.format("YYYY-MM-DD");


  for (const user of users) {
    const existingMeal = await Meal.findOne({ userId: user._id, dateKey: todayKey });
    if (existingMeal) {
      console.log(`🟡 Meal already exists for ${user.name} (${todayKey})`);
      continue;
    }

    const pref = user.mealPreference;
    const mealOrder = ["breakfast", "lunch", "dinner"];

    const meals = {};
    let totalCost = 0;

    for (const mealType of mealOrder) {
      const prefStatus = pref[mealType];

      if (prefStatus.status === "on") {
        const guests = prefStatus.guests ?? 0;
        const totalMealCount = 1 + guests;
        const costPerMeal = costMap[mealType];
        const costForThisMeal = totalMealCount * costPerMeal;

        if (user.balance >= totalCost + costForThisMeal) {
          meals[mealType] = {
            status: "pending",
            value: totalMealCount,
            guests,
          };
          totalCost += costForThisMeal;
        } else {
          console.log(`⚠️ ${user.name} doesn't have enough balance for ${mealType}. Marking as skipped.`);
          meals[mealType] = {
            status: "skipped",
            value: 0,
            guests: 0,
          };
        }
      } else {
        meals[mealType] = {
          status: "skipped",
          value: 0,
          guests: 0,
        };
      }
    }

    const hasValidMeal = Object.values(meals).some(meal => meal.status === "pending");

    if (!hasValidMeal) {
      console.log(`❌ ${user.name} has no valid meals today. Skipping user.`);
      continue;
    }

    // Deduct cost and update user
    user.balance -= totalCost;
    await user.save();

    // Save meal entry
    const newMeal = new Meal({
      userId: user._id,
      date: today,
      dateKey: todayKey,
      meals,
    });

    await newMeal.save();

    console.log(`✅ ${user.name}'s meals saved. Total cost: ৳${totalCost}`);
  }
};


//automatic meal planner: Run at 12:00 AM Bangladesh time daily
cron.schedule('14 2 * * *', () => {
  const now = moment().tz("Asia/Dhaka").format("YYYY-MM-DD HH:mm:ss");
  console.log(`🕛 Running daily meal plan at ${now}`);
  createTodayMealPlan();
}, {
  scheduled: true,
  timezone: "Asia/Dhaka"
});



app.get("/user/:userId/today-meal", async (req, res) => {
  const { userId } = req.params;
  const bdTodayKey = moment().tz("Asia/Dhaka").format("YYYY-MM-DD");

  const mealDoc = await Meal.findOne({ userId, dateKey: bdTodayKey });

  if (!mealDoc) {
    return res.status(404).json({ message: "Meal plan not found" });
  }

  res.json(mealDoc.meals);
});

// -----------------------------
// today meal changes
// -----------------------------
app.post("/user/submit-today-meal", async (req, res) => {
  try {
    const { userId, meals } = req.body;
    if (!userId || !meals) {
      return res.status(400).json({ message: "userId and meals are required" });
    }

    const bdNow = moment().tz("Asia/Dhaka");
    const todayKey = bdNow.format("YYYY-MM-DD");
    const todayDate = bdNow.startOf("day").toDate();

    const cutoffHours = {
      breakfast: 2,
      lunch: 8,
      dinner: 14,
    };

    const editableMeals = {};
    for (const meal in cutoffHours) {
      const cutoff = moment.tz("Asia/Dhaka").startOf("day").hour(cutoffHours[meal]);
      if (bdNow.isBefore(cutoff)) {
        editableMeals[meal] = true;
      }
    }

    const existingMeal = await Meal.findOne({ userId, dateKey: todayKey });
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    let totalCost = 0;

    if (existingMeal) {
      for (const meal in meals) {
        if (editableMeals[meal]) {
          const { status, guests = 0 } = meals[meal];
          if (status === "pending") {
            totalCost += costMap[meal] * (1 + guests);
          }

          existingMeal.meals[meal] = meals[meal];
        }
      }

      await existingMeal.save();
    } else {
      const filteredMeals = {};
      for (const meal of ["breakfast", "lunch", "dinner"]) {
        if (editableMeals[meal] && meals[meal]) {
          const { status, guests = 0 } = meals[meal];
          if (status === "pending") {
            totalCost += costMap[meal] * (1 + guests);
          }
          filteredMeals[meal] = meals[meal];
        }
      }

      const newMeal = new Meal({
        userId,
        date: todayDate,
        dateKey: todayKey,
        meals: filteredMeals,
      });

      await newMeal.save();
    }

    // Deduct balance
    user.balance -= totalCost;
    await user.save();

    return res.status(200).json({
      message: existingMeal ? "Meal plan updated" : "Meal plan created",
      balanceDeducted: totalCost,
      currentBalance: user.balance,
    });

  } catch (error) {
    console.error("Error handling meal submission:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
});


// -----------------------------
// Update Meal preference
// -----------------------------

app.patch("/update/meal-preference", async (req, res) => {
  const { userId, mealPreference} = req.body;
  // Example: mealPreference = { breakfast: 'on', lunch: 'off', dinner: 'on' }

  console.log(userId, mealPreference);

  const bdNow = moment().tz("Asia/Dhaka");
  const todayKey = bdNow.format("YYYY-MM-DD");
  if (!userId || !mealPreference) {
    return res.status(400).json({ msg: "Missing required fields" });
  }

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { mealPreference },
      { new: true } // return the updated document
    );

    if (!updatedUser) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({
      msg: "Meal preference updated",
      mealPreference: updatedUser.mealPreference,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});


// -----------------------------
// Confirm Meal (Mark as Confirmed)
// -----------------------------
app.post("/api/meal/confirm", async (req, res) => {
  const { userId, type } = req.body;
  const costMap = { breakfast: 25, lunch: 50, dinner: 35 };
  const cost = costMap[type];

  const bdNow = moment().tz("Asia/Dhaka");
  const todayKey = bdNow.format("YYYY-MM-DD");

  const user = await User.findById(userId);
  if (!user || user.balance < cost) {
    return res.status(400).json({ msg: "Insufficient balance" });
  }

  const meal = await Meal.findOne({ userId, dateKey: todayKey });
  if (!meal) return res.status(404).json({ msg: "Meal not found" });

  meal.meals[type].status = "confirmed";
  await meal.save();

  user.balance -= cost;
  await user.save();

  res.json({ msg: "Meal confirmed and balance deducted" });
});

// -----------------------------
// add payment
// -----------------------------

app.post("/add-payment", async (req, res) => {
  const { moneyAmount, paymentMethod, _id } = req.body;
  const numericAmount = Number(moneyAmount);
  if (isNaN(numericAmount)) {
    return res.status(400).json({ message: "Amount must be a valid number" });
  }
  console.log(numericAmount, paymentMethod, _id);

  try {
    if (!moneyAmount || !paymentMethod || !_id) {
      return res.status(400).json({ msg: "Missing required fields" });
    }
    // const bdToday = moment().tz('Asia/Dhaka').startOf('day');
    const bdTime = moment().tz("Asia/Dhaka").format("YYYY-MM-DD HH:mm:ss");
    const today = moment().tz("Asia/Dhaka").format("YYYY-MM-DD");

    const newPayment = new Payment({
      userId: _id,
      date: bdTime,
      dateKey: today,
      payment: {
        amount: numericAmount,
        paymentMethod: paymentMethod,
      },
    });

    const updatedUser = await User.findByIdAndUpdate(
      _id,
      { $inc: { balance: numericAmount } }, // আগের balance + 50
      { new: true }
    );

    await newPayment.save();

    res.json({ message: "save payment successfully" });
  } catch (error) {
    console.error("payment Error:", error);
    res.status(500).json({ message: "Server error." });
  }
});



// -----------------------------
// admin meal operation
// -----------------------------


app.get("/report", async (req, res) => {
  const { meal } = req.query;
  if (!["breakfast", "lunch", "dinner"].includes(meal)) {
    return res.status(400).json({ error: "Invalid meal type" });
  }

  const dateKey = moment().tz("Asia/Dhaka").format("YYYY-MM-DD");

  try {
    const todayMeals = await Meal.find({ dateKey }).populate("userId", "name");

    const served = [];
    const pending = [];
    const totalList = [];

    todayMeals.forEach((m) => {
      const status = m.meals[meal]?.status;
      const guest = m.meals[meal]?.guest || 0;

      const userInfo = {
        name: m.userId?.name || "Unknown",
        _id: m.userId?._id || m._id,
        mealId: m._id,
        guest,
      };

      if (status === "confirmed") served.push(userInfo);
      if (status === "pending") pending.push(userInfo);
      if (status !== "skipped" || guest > 0) totalList.push(userInfo); // include guests too
    });

    res.json({
      served,
      pending,
      totalList,
    });
  } catch (err) {
    console.error("Error fetching report:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Confirm meal endpoint
app.patch("/report/confirm/:id", async (req, res) => {
  const { id } = req.params;
  const { mealType } = req.body;

  if (!["breakfast", "lunch", "dinner"].includes(mealType)) {
    return res.status(400).json({ error: "Invalid meal type" });
  }

  try {
    const mealDoc = await Meal.findById(id);
    if (!mealDoc) return res.status(404).json({ error: "Meal not found" });

    mealDoc.meals[mealType].status = "confirmed";
    await mealDoc.save();

    res.json({ success: true });
  } catch (err) {
    console.error("Error confirming meal:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// -----------------------------
// Start Server
// -----------------------------
app.get("/", (req, res) => {
  res.send("server is running");
});

app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
