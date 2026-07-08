import express from "express";
import upload from "../middleware/upload.js";
import {
  addProperty,
  getAllProperties,
  getPropertiesByOwner,
  getPendingProperties,
  updatePropertyStatus,
  updateProperty,
  deleteProperty,
  searchByLocation,
} from "../controllers/PropertyController.js";

const PropertyRouter = express.Router();

// ================= OWNER ROUTES =================

// Add new property (owner)
PropertyRouter.post("/add", upload.fields([ { name: "images", maxCount: 10 }, 
  { name: "reviewVideo", maxCount: 1 }
  ]),
  addProperty
);

// Get all properties of a specific owner
PropertyRouter.get("/owner/:ownerId", getPropertiesByOwner);

// Update property (owner)
PropertyRouter.put("/update/:id", upload.fields([ { name: "images", maxCount: 10 },
    { name: "reviewVideo", maxCount: 1 }
  ]),
  updateProperty
);

// Delete property (owner)
PropertyRouter.delete("/delete/:id", deleteProperty);


// ================= PUBLIC USER ROUTES =================

// Get all approved properties (visible to users)
PropertyRouter.get("/all", getAllProperties);
// Search nearest properties
PropertyRouter.get("/search/location", searchByLocation);


// ================= ADMIN ROUTES =================

// Get all pending properties (admin)
PropertyRouter.get("/pending", getPendingProperties);

// Approve / Reject property (admin)
PropertyRouter.put("/status/:id", updatePropertyStatus);


export default PropertyRouter;
