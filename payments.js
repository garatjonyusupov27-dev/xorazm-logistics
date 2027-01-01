const express = require("express");
const router = express.Router();

router.get("/status", (req, res) => {
  res.json({
    ok: true,
    licenseStatus: process.env.LICENSE_STATUS || "active",
    expiresAt: process.env.LICENSE_EXPIRES_AT || "2027-12-31"
  });
});

router.post("/verify", (req, res) => {
  const secret = req.headers["x-owner-key"];
  if (!process.env.OWNER_SECRET_KEY || secret !== process.env.OWNER_SECRET_KEY) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }
  res.json({ ok: true, verified: true });
});

module.exports = router;
