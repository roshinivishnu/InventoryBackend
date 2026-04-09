import { inventory  } from "../model/inventoryData.js";

// Add item
export const addItem = (req, res, next) => {
  try {
    const item = { id: Date.now().toString(), ...req.body };
    inventory.push(item);
    res.status(201).json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// Get all items + filtering + search
export const getItems = (req, res, next) => {
  try {
    let result = [...inventory];

    const { category, name, minQty } = req.query;

    if (category) {
      result = result.filter(i => i.category === category);
    }

    if (name) {
      result = result.filter(i =>
        i.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    if (minQty) {
      result = result.filter(i => i.quantity >= Number(minQty));
    }

    res.json({ success: true, count: result.length, data: result });
  } catch (err) {
    next(err);
  }
};

// Get single item
export const getItem = (req, res, next) => {
  try {
    const item = inventory.find(i => i.id === req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    res.json({ success: true, data: item });
  } catch (err) {
    next(err);
  }
};

// Update item
export const updateItem = (req, res, next) => {
  try {
    const index = inventory.findIndex(i => i.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    inventory[index] = { ...inventory[index], ...req.body };

    res.json({ success: true, data: inventory[index] });
  } catch (err) {
    next(err);
  }
};

// Delete item
export const deleteItem = (req, res, next) => {
  try {
    const index = inventory.findIndex(i => i.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const deleted = inventory.splice(index, 1);

    res.json({ success: true, data: deleted[0] });
  } catch (err) {
    next(err);
  }
};