const db = require("../config/db")

exports.addFood = (req, res) => {

  const { restaurant_id, food_type, quantity, pickup_time, location } = req.body

  const query = "INSERT INTO food_donations (restaurant_id,food_type,quantity,pickup_time,location) VALUES (?,?,?,?,?)"

  db.query(query,[restaurant_id,food_type,quantity,pickup_time,location],(err,result)=>{

    if(err){
        return res.status(500).json(err)
    }
    const io = req.app.get("io");

io.emit("newFoodDonation", {
  food_type,
  quantity,
  pickup_time,
  location
});

    res.json({message:"Food donation added successfully"})
  })
}

exports.getAvailableFood = (req, res) => {

  const query = "SELECT * FROM food_donations WHERE status = 'available'"

  db.query(query,(err,result)=>{

    if(err){
        return res.status(500).json(err)
    }

    res.json(result)
  })
}

exports.acceptPickup = (req, res) => {

  const { food_id, volunteer_id } = req.body

  const pickupQuery = "INSERT INTO pickups (food_id, volunteer_id) VALUES (?,?)"

  db.query(pickupQuery,[food_id,volunteer_id],(err,result)=>{

    if(err){
        return res.status(500).json(err)
    }

    const updateFood = "UPDATE food_donations SET status='claimed' WHERE id=?"

    db.query(updateFood,[food_id])

    res.json({message:"Pickup request accepted"})
  })
}

exports.getPickups = (req, res) => {

  const query = "SELECT * FROM pickups"

  db.query(query,(err,result)=>{

    if(err){
        return res.status(500).json(err)
    }

    res.json(result)
  })
}

exports.getStats = (req, res) => {

  const donationsQuery = "SELECT COUNT(*) AS total_donations FROM food_donations";
  const pickupsQuery = "SELECT COUNT(*) AS total_pickups FROM pickups";
  const mealsQuery = "SELECT SUM(quantity) AS total_meals FROM food_donations";

  db.query(donationsQuery, (err, donationsResult) => {

    if (err) return res.status(500).json(err);

    db.query(pickupsQuery, (err, pickupsResult) => {

      if (err) return res.status(500).json(err);

      db.query(mealsQuery, (err, mealsResult) => {

        if (err) return res.status(500).json(err);

        res.json({
          total_donations: donationsResult[0].total_donations,
          total_pickups: pickupsResult[0].total_pickups,
          total_meals: mealsResult[0].total_meals
        });

      });

    });

  });

};

exports.getVolunteerPickups = (req, res) => {

  const volunteerId = req.params.id;

  const query = `
    SELECT pickups.*, food_donations.food_type, food_donations.location
    FROM pickups
    JOIN food_donations
    ON pickups.food_id = food_donations.id
    WHERE volunteer_id = ?
  `;

  db.query(query, [volunteerId], (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

};

exports.completePickup = (req, res) => {

  const pickupId = req.params.id;

  const query = "UPDATE pickups SET status='completed' WHERE id=?";

  db.query(query,[pickupId],(err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({message:"Pickup completed"});

  });

};