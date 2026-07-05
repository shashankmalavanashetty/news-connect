const express = require("express");
const db = require("./config/db");
const QRCode = require("qrcode");

const app = express();

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Newspaper Management Backend Running");
});

// GET ALL USERS
app.get("/users", (req, res) => {

    db.query(
        "SELECT * FROM users",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);

        }
    );

});

// POST USER
app.post("/users", (req, res) => {

    const { full_name, email, phone, password, role } = req.body;

    const sql = `
        INSERT INTO users
        (full_name, email, phone, password, role)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [full_name, email, phone, password, role],
        (err, result) => {

            if (err) {

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(400).json({
                        message: "Email or Phone already exists"
                    });
                }

                return res.status(500).json(err);
            }

            res.json({
                message: "User Added Successfully",
                userId: result.insertId
            });

        }
    );

});

/// ADD DELIVERY BOY
app.post("/delivery-boys", (req, res) => {

    const {
        user_id,
        vehicle_type,
        is_available
    } = req.body;

    const sql = `
        INSERT INTO delivery_boys
        (user_id, vehicle_type, is_available)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [user_id, vehicle_type, is_available],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Delivery Boy Added Successfully",
                deliveryBoyId: result.insertId
            });

        }
    );

});

// GET ALL DELIVERY BOYS
app.get("/delivery-boys", (req, res) => {

    db.query(
        "SELECT * FROM delivery_boys",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);

        }
    );

});

// ADD SUBSCRIBER
app.post("/subscribers", (req, res) => {

    const {
        user_id,
        house_no,
        street,
        city,
        pincode,
        latitude,
        longitude,
        qr_code,
        subscription_status
    } = req.body;

    const sql = `
        INSERT INTO subscribers
        (
            user_id,
            house_no,
            street,
            city,
            pincode,
            latitude,
            longitude,
            qr_code,
            subscription_status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            user_id,
            house_no,
            street,
            city,
            pincode,
            latitude,
            longitude,
            qr_code,
            subscription_status
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Subscriber Added Successfully",
                subscriberId: result.insertId
            });

        }
    );

});

// GET ALL SUBSCRIBERS
app.get("/subscribers", (req, res) => {

    db.query(
        "SELECT * FROM subscribers",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);

        }
    );

});

// ASSIGN DELIVERY BOY TO SUBSCRIBER
app.post("/assignments", (req, res) => {

    const {
        subscriber_id,
        delivery_boy_id
    } = req.body;

    const sql = `
        INSERT INTO delivery_assignments
        (subscriber_id, delivery_boy_id)
        VALUES (?, ?)
    `;

    db.query(
        sql,
        [subscriber_id, delivery_boy_id],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Assignment Created Successfully",
                assignmentId: result.insertId
            });

        }
    );

});

// GET ALL ASSIGNMENTS
app.get("/assignments", (req, res) => {

    db.query(
        `
        SELECT
            da.assignment_id,
            u.full_name AS delivery_boy,
            s.subscriber_id,
            s.house_no,
            s.street,
            s.city,
            da.assigned_date
        FROM delivery_assignments da
        JOIN delivery_boys dboy
            ON da.delivery_boy_id = dboy.delivery_boy_id
        JOIN users u
            ON dboy.user_id = u.user_id
        JOIN subscribers s
            ON da.subscriber_id = s.subscriber_id
        `,
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);

        }
    );

});

app.post("/generate-qr/:subscriberId", async (req, res) => {

    const subscriberId = req.params.subscriberId;

    try {

        const qrData = `SUBSCRIBER_${subscriberId}`;

        const qrCode = await QRCode.toDataURL(qrData);

       db.query(
    "UPDATE subscribers SET qr_code=? WHERE subscriber_id=?",
    [qrCode, subscriberId],
    (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Subscriber not found"
            });
        }

        res.json({
            message: "QR Code Generated",
            subscriberId,
            affectedRows: result.affectedRows
        });

    }
);

    } catch (error) {

        res.status(500).json(error);

    }

});

//delivery record
app.post("/deliveries", (req, res) => {

    const {
        subscriber_id,
        delivery_boy_id,
        delivery_date
    } = req.body;

    const sql = `
        INSERT INTO deliveries
        (
            subscriber_id,
            delivery_boy_id,
            delivery_date
        )
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [subscriber_id, delivery_boy_id, delivery_date],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Delivery Created",
                deliveryId: result.insertId
            });

        }
    );

});

//get all deliveries
app.get("/deliveries", (req, res) => {

    db.query(
        "SELECT * FROM deliveries",
        (err, results) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(results);

        }
    );

});

app.put("/deliveries/:id/near-house", (req, res) => {

    const deliveryId = req.params.id;

    db.query(
        `
        UPDATE deliveries
        SET status='NEAR_HOUSE'
        WHERE delivery_id=?
        `,
        [deliveryId],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Status Updated To NEAR_HOUSE"
            });

        }
    );

});

app.put("/deliveries/:id/delivered", (req, res) => {

    const deliveryId = req.params.id;

    db.query(
        `
        UPDATE deliveries
        SET status='DELIVERED',
            scan_time=NOW()
        WHERE delivery_id=?
        `,
        [deliveryId],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Newspaper Delivered"
            });

        }
    );

});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});